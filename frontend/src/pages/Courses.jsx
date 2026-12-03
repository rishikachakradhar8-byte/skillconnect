import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Re-fetch shortly after the user stops typing.
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      api.courses(search.trim())
        .then((data) => { setCourses(data); setError(null); })
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <>
      <h1>Available courses</h1>
      <input className="search" placeholder="Search by course name or category"
             value={search} onChange={(e) => setSearch(e.target.value)} />
      {error && <p className="notice error">{error}</p>}
      {!loading && !error && courses.length === 0 && <p className="hint">No courses match your search.</p>}
      <div className="grid">
        {courses.map((c) => (
          <Link to={`/courses/${c.id}`} className="card course" key={c.id}>
            <span className="tag">{c.category}</span>
            <h2>{c.title}</h2>
            <p>{c.description}</p>
            <p className="meta">{c.duration} · {c.trainer} · ₹{c.fee}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
