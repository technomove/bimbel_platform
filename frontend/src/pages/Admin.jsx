import { useEffect, useState } from "react";
import axios from "axios";

export default function Admin({ token }) {
    const [courses, setCourses] = useState([]);
    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [description, setDescription] = useState("");

    useEffect(() => {
        axios
            .get("http://localhost:4000/api/courses")
            .then(res => setCourses(res.data));
    }, []);

    async function addCourse() {
        const res = await axios.post(
            "http://localhost:4000/api/admin/courses",
            { title, subject, description },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        setCourses([...courses, res.data]);
        setTitle("");
        setSubject("");
        setDescription("");
    }

    async function deleteCourse(id) {
        await axios.delete(
            `http://localhost:4000/api/admin/courses/${id}`,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        setCourses(courses.filter(c => c.id !== id));
    }

    return (
        <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
                Admin Panel 👑
            </h2>

            <div className="bg-white border rounded-lg p-4 mb-6">
                <h3 className="font-semibold mb-2">Add Course</h3>

                <input
                    className="border rounded p-2 w-full mb-2"
                    placeholder="Title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />
                <input
                    className="border rounded p-2 w-full mb-2"
                    placeholder="Subject"
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                />
                <textarea
                    className="border rounded p-2 w-full mb-2"
                    placeholder="Description"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />

                <button
                    onClick={addCourse}
                    className="bg-red-600 text-white px-4 py-1.5 rounded hover:bg-red-700"
                >
                    Add Course
                </button>
            </div>

            <ul className="space-y-2">
                {courses.map(c => (
                    <li
                        key={c.id}
                        className="bg-white border rounded p-3 flex justify-between"
                    >
                        <span className="font-medium">{c.title}</span>
                        <button
                            onClick={() => deleteCourse(c.id)}
                            className="text-red-600 hover:underline"
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
