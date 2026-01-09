import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";

import {
  signToken,
  authMiddleware,
  adminOnly,
  superAdminOnly,
} from "./auth.js";

import { users, courses, enrollments } from "./db.js";

const app = express();

/* ================= MIDDLEWARE ================= */

app.use(cors());
app.use(express.json());

/* ================= BASIC ================= */

app.get("/", (req, res) => {
  res.json({
    app: "Blessing Bimbel Platform API",
    status: "running",
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

/* ================= AUTH ================= */

// REGISTER (default role = user)
app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Incomplete data" });
  }

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({ message: "Email already used" });
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = {
    id: users.length + 1,
    name,
    email,
    password: hashed,
    role: "user",
  };

  users.push(user);

  const token = signToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  res.json({ token });
});

// LOGIN
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = signToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  res.json({ token });
});

/* ================= USER ================= */

// WHO AM I
app.get("/api/me", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

// GET ALL COURSES (PUBLIC)
app.get("/api/courses", (req, res) => {
  res.json(courses);
});

// ENROLL COURSE
app.post("/api/enroll/:courseId", authMiddleware, (req, res) => {
  const userId = req.user.id;
  const courseId = Number(req.params.courseId);

  const course = courses.find(c => c.id === courseId);
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  const already = enrollments.find(
    e => e.userId === userId && e.courseId === courseId
  );
  if (already) {
    return res.status(400).json({ message: "Already enrolled" });
  }

  enrollments.push({ userId, courseId });
  res.json({ message: "Enrolled successfully" });
});

// GET MY COURSES
app.get("/api/my-courses", authMiddleware, (req, res) => {
  const userId = req.user.id;

  const myCourseIds = enrollments
    .filter(e => e.userId === userId)
    .map(e => e.courseId);

  const myCourses = courses.filter(c =>
    myCourseIds.includes(c.id)
  );

  res.json(myCourses);
});

/* ================= ADMIN ================= */

// ADMIN TEST (admin & superadmin allowed)
app.get(
  "/api/admin/test",
  authMiddleware,
  adminOnly,
  (req, res) => {
    res.json({ message: "Welcome admin 👑" });
  }
);

// CREATE COURSE
app.post(
  "/api/admin/courses",
  authMiddleware,
  adminOnly,
  (req, res) => {
    const { title, subject, description } = req.body;

    if (!title || !subject) {
      return res.status(400).json({ message: "Title & subject required" });
    }

    const newCourse = {
      id: courses.length + 1,
      title,
      subject,
      description: description || "",
    };

    courses.push(newCourse);
    res.json(newCourse);
  }
);

// DELETE COURSE
app.delete(
  "/api/admin/courses/:id",
  authMiddleware,
  adminOnly,
  (req, res) => {
    const id = Number(req.params.id);
    const index = courses.findIndex(c => c.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Course not found" });
    }

    courses.splice(index, 1);
    res.json({ message: "Course deleted" });
  }
);

/* ================= SUPERADMIN ================= */

// PROMOTE USER → ADMIN
app.post(
  "/api/superadmin/users/:id/promote-admin",
  authMiddleware,
  superAdminOnly,
  (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = "admin";
    res.json({ message: "User promoted to admin", user });
  }
);

// PROMOTE ADMIN → SUPERADMIN
app.post(
  "/api/superadmin/admins/:id/promote-superadmin",
  authMiddleware,
  superAdminOnly,
  (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = "superadmin";
    res.json({ message: "Admin promoted to superadmin", user });
  }
);

// DEMOTE ANY → USER
app.post(
  "/api/superadmin/users/:id/demote",
  authMiddleware,
  superAdminOnly,
  (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = "user";
    res.json({ message: "User demoted to user", user });
  }
);

// LIST ALL USERS (SUPERADMIN ONLY)
app.get(
  "/api/superadmin/users",
  authMiddleware,
  superAdminOnly,
  (req, res) => {
    const safeUsers = users.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
    }));

    res.json(safeUsers);
  }
);


/* ================= SERVER ================= */

app.listen(4000, () => {
  console.log("Server running at http://localhost:4000");
});
