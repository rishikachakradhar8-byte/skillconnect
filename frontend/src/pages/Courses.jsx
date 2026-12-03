import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { tone, initials, rupees } from "../util";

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
      <section className="hero">
        <h1>Pick a course.<br />Start learning this month.</h1>
        <p>Short, practical courses. Search by name or category and enroll in one click.</p>
        <input className="hero-search" placeholder="Search by course name or category"
               aria-label="Search courses" value={search} onChange={(e) => setSearch(e.target.value)} />
      </section>

      <h2 className="section-title">
        {search.trim() ? `Results for “${search.trim()}”` : "All courses"}
        {!loading && !error && <span className="count">{courses.length}</span>}
      </h2>

      {error && <p className="notice error">{error}</p>}
      {loading && !error && <p className="hint">Loading courses…</p>}
      {!loading && !error && courses.length === 0 && (
        <p className="empty">No courses match your search. Try a different name or category.</p>
      )}

      <div className="grid">
        {courses.map((c) => (
          <Link to={`/courses/${c.id}`} className={`course tone-${tone(c.category)}`} key={c.id}>
            <div className="course-top">
              <span className="chip">{c.category}</span>
              <span className="mono">{initials(c.title)}</span>
            </div>
            <div className="course-body">
              <h2>{c.title}</h2>
              <p className="desc">{c.description}</p>
              <div className="course-foot">
                <span className="meta">{[c.duration, c.trainer].filter(Boolean).join(" with ")}</span>
                <strong className="fee">{rupees(c.fee)}</strong>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
