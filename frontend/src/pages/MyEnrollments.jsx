import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function MyEnrollments({ user }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.myEnrollments(user.id).then(setItems).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <h1>My enrollments</h1>
      {error && <p className="notice error">{error}</p>}
      {!error && items.length === 0 && (
        <p className="hint">You have not enrolled in any course yet. <Link to="/">Browse courses</Link></p>
      )}
      {items.length > 0 && (
        <table>
          <thead><tr><th>Course</th><th>Enrolled on</th><th>Status</th></tr></thead>
          <tbody>
            {items.map((e) => (
              <tr key={e.id}>
                <td><Link to={`/courses/${e.courseId}`}>{e.courseTitle}</Link></td>
                <td>{e.enrollmentDate}</td>
                <td>{e.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
