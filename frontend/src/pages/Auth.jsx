import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Auth({ setToken }) {
    const navigate = useNavigate();
    const [mode, setMode] = useState("login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function submit() {
        try {
            const url =
                mode === "login"
                    ? "http://localhost:4000/api/login"
                    : "http://localhost:4000/api/register";

            const payload =
                mode === "login"
                    ? { email, password }
                    : { name, email, password };

            const res = await axios.post(url, payload);
            localStorage.setItem("token", res.data.token);
            setToken(res.data.token);
            navigate("/dashboard");
        } catch {
            setError("Auth failed");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded shadow w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-6 text-center">
                    {mode === "login" ? "Login" : "Register"}
                </h2>

                {mode === "register" && (
                    <input
                        className="w-full mb-3 px-3 py-2 border rounded"
                        placeholder="Name"
                        onChange={e => setName(e.target.value)}
                    />
                )}

                <input
                    className="w-full mb-3 px-3 py-2 border rounded"
                    placeholder="Email"
                    onChange={e => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="w-full mb-4 px-3 py-2 border rounded"
                    placeholder="Password"
                    onChange={e => setPassword(e.target.value)}
                />

                {error && <p className="text-red-600 mb-3">{error}</p>}

                <button
                    onClick={submit}
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    {mode === "login" ? "Login" : "Register"}
                </button>

                <p className="text-center mt-4">
                    <button
                        onClick={() =>
                            setMode(mode === "login" ? "register" : "login")
                        }
                        className="text-blue-600 hover:underline"
                    >
                        {mode === "login" ? "Register" : "Login"}
                    </button>
                </p>
            </div>
        </div>
    );
}
