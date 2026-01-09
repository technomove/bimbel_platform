import { useEffect, useState } from "react";
import axios from "axios";

export default function MyCourses({ token }) {
    const [myCourses, setMyCourses] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:4000/api/my-courses", {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => setMyCourses(res.data));
    }, []);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">My Courses</h2>

            {myCourses.length === 0
                ? <p>No courses yet.</p>
                : myCourses.map(c => <div key={c.id}>{c.title}</div>)
            }
        </div>
    );
}
