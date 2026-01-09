import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="flex items-center gap-4 mb-6 border-b pb-4">
      <Link
        to="/dashboard"
        className="font-semibold hover:text-blue-600"
      >
        Dashboard
      </Link>

      <Link
        to="/courses"
        className="font-semibold hover:text-blue-600"
      >
        Courses
      </Link>

      <Link
        to="/my-courses"
        className="font-semibold hover:text-blue-600"
      >
        My Courses
      </Link>

      {(user?.role === "admin" || user?.role === "superadmin") && (
        <Link
          to="/admin"
          className="font-semibold text-red-600 hover:text-red-700"
        >
          Admin
        </Link>
      )}

      {user?.role === "superadmin" && (
        <Link
          to="/superadmin"
          className="font-semibold text-purple-600 hover:text-purple-700"
        >
          Superadmin
        </Link>
      )}

      <button
        onClick={onLogout}
        className="ml-auto px-4 py-1.5 rounded border hover:bg-gray-100"
      >
        Logout
      </button>
    </nav>
  );
}
