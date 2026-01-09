import jwt from "jsonwebtoken";

const SECRET = "dev-secret"; // nanti pindah ke .env

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: "1d" });
}

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: "No token" });

  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

export function adminOnly(req, res, next) {
  if (req.user.role !== "admin" && req.user.role !== "superadmin") {
    return res.status(403).json({ message: "Admin only" });
  }
  next();
}

export function superAdminOnly(req, res, next) {
  if (req.user.role !== "superadmin") {
    return res.status(403).json({ message: "Superadmin only" });
  }
  next();
}

