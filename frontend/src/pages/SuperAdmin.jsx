import { useEffect, useState } from "react";
import axios from "axios";

export default function SuperAdmin({ token }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const API = "http://localhost:4000";

  async function fetchUsers() {
    try {
      const res = await axios.get(
        `${API}/api/superadmin/users`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setUsers(res.data);
    } catch {
      alert("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  async function action(confirmText, request) {
    if (!window.confirm(confirmText)) return;
    await request();
    fetchUsers();
  }

  function roleBadge(role) {
    const base = "px-2 py-0.5 rounded text-xs font-semibold";
    if (role === "user") return <span className={`${base} bg-gray-200`}>USER</span>;
    if (role === "admin") return <span className={`${base} bg-red-200 text-red-700`}>ADMIN</span>;
    if (role === "superadmin") return <span className={`${base} bg-purple-200 text-purple-700`}>SUPERADMIN</span>;
  }

  if (loading) return <p>Loading users...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-purple-700">
        Superadmin Panel 👑
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 bg-white">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="border px-3 py-2">ID</th>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Email</th>
              <th className="border px-3 py-2">Role</th>
              <th className="border px-3 py-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map(u => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="border px-3 py-2">{u.id}</td>
                <td className="border px-3 py-2">{u.name}</td>
                <td className="border px-3 py-2">{u.email}</td>
                <td className="border px-3 py-2">
                  {roleBadge(u.role)}
                </td>
                <td className="border px-3 py-2 space-x-2">
                  {u.role === "user" && (
                    <button
                      onClick={() =>
                        action(
                          "Promote user to admin?",
                          () =>
                            axios.post(
                              `${API}/api/superadmin/users/${u.id}/promote-admin`,
                              {},
                              { headers: { Authorization: `Bearer ${token}` } }
                            )
                        )
                      }
                      className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                    >
                      Promote → Admin
                    </button>
                  )}

                  {u.role === "admin" && (
                    <>
                      <button
                        onClick={() =>
                          action(
                            "Promote admin to superadmin?",
                            () =>
                              axios.post(
                                `${API}/api/superadmin/admins/${u.id}/promote-superadmin`,
                                {},
                                { headers: { Authorization: `Bearer ${token}` } }
                              )
                          )
                        }
                        className="bg-purple-600 text-white px-2 py-1 rounded hover:bg-purple-700"
                      >
                        Promote → Superadmin
                      </button>

                      <button
                        onClick={() =>
                          action(
                            "Demote admin to user?",
                            () =>
                              axios.post(
                                `${API}/api/superadmin/users/${u.id}/demote`,
                                {},
                                { headers: { Authorization: `Bearer ${token}` } }
                              )
                          )
                        }
                        className="bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
                      >
                        Demote → User
                      </button>
                    </>
                  )}

                  {u.role === "superadmin" && (
                    <span className="text-gray-400 text-sm">No action</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
