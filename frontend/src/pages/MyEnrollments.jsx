import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { tone, initials, niceDate } from "../util";

export default function MyEnrollments({ user }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.myEnrollments(user.id).then(setItems).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <h1 className="page-title">My enrollments</h1>
      {error && <p className="notice error">{error}</p>}
      {!error && items.length === 0 && (
        <p className="empty">You have not enrolled in any course yet. <Link to="/">Browse courses</Link></p>
      )}
      {items.map((e) => (
        <div className={`enroll tone-${tone(e.courseTitle)}`} key={e.id}>
          <span className="badge">{initials(e.courseTitle)}</span>
          <div className="enroll-info">
            <Link to={`/courses/${e.courseId}`}>{e.courseTitle}</Link>
            <span className="meta">Enrolled on {niceDate(e.enrollmentDate)}</span>
          </div>
          <span className="pill">{e.status === "ENROLLED" ? "Enrolled" : e.status}</span>
        </div>
      ))}
    </>
  );
}
