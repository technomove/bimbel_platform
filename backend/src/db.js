// USERS
// Password superadmin (plaintext): rudyridurudy
// Password sudah di-hash menggunakan bcrypt (10 rounds)

export const users = [
  {
    id: 1,
    name: "Super Admin",
    email: "admin@blessingbimbel",
    password: "$2b$10$wsTxv39thvLmnV1KKMnf.egF9fwHTgpf6aa2yYtEjWQqNqaVlwzcC",
    role: "superadmin",
  },
  {
    id: 2,
    name: "Student",
    email: "student@test.com",
    password: "$2b$10$yKY7qSiPj5sei2A5Q0uplOmC5i6ZVpnsUfbILezeGevmq9Vdrk6r.",
    role: "user",
  },
];

// COURSES
export const courses = [
  {
    id: 1,
    title: "Mathematics GCSE",
    subject: "Math",
    description: "Algebra, Geometry, and Exam Practice",
  },
  {
    id: 2,
    title: "Science GCSE",
    subject: "Science",
    description: "Physics, Chemistry, and Biology basics",
  },
];

// ENROLLMENTS
export const enrollments = [];
