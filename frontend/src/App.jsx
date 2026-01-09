import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import MyCourses from "./pages/MyCourses";
import Admin from "./pages/Admin";
import SuperAdmin from "./pages/SuperAdmin";

/* ================= UTIL ================= */

function parseJwt(token) {
    try {
        return JSON.parse(atob(token.split(".")[1]));
    } catch {
        return null;
    }
}

/* ================= APP ================= */

export default function App() {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const user = token ? parseJwt(token) : null;

    function logout() {
        localStorage.removeItem("token");
        setToken(null);
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            {/* Navbar hanya muncul jika login */}
            {token && <Navbar user={user} onLogout={logout} />}

            <Routes>
                {/* PUBLIC */}
                <Route path="/" element={<Home />} />
                <Route
                    path="/login"
                    element={
                        token
                            ? <Navigate to="/dashboard" />
                            : <Auth setToken={setToken} />
                    }
                />

                {/* PRIVATE */}
                <Route
                    path="/dashboard"
                    element={
                        token
                            ? <Dashboard />
                            : <Navigate to="/" />
                    }
                />

                <Route
                    path="/courses"
                    element={
                        token
                            ? <Courses token={token} />
                            : <Navigate to="/" />
                    }
                />

                <Route
                    path="/my-courses"
                    element={
                        token
                            ? <MyCourses token={token} />
                            : <Navigate to="/" />
                    }
                />

                <Route
                    path="/admin"
                    element={
                        token && (user?.role === "admin" || user?.role === "superadmin")
                            ? <Admin token={token} />
                            : <Navigate to="/" />
                    }
                />


                <Route
                    path="/superadmin"
                    element={
                        token && user?.role === "superadmin"
                            ? <SuperAdmin token={token} />
                            : <Navigate to="/" />
                    }
                />

                {/* FALLBACK */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </div>
    );
}
