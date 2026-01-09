import { useEffect, useState } from "react";
import axios from "axios";

export default function Courses({ token }) {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:4000/api/courses")
            .then(res => setCourses(res.data));
    }, []);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Courses</h2>

            {courses.map(c => (
                <div key={c.id}>{c.title}</div>
            ))}
        </div>
    );
}
