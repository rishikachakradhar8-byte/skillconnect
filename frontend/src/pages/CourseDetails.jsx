import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api";
import { tone, initials, rupees } from "../util";

export default function CourseDetails({ user }) {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [message, setMessage] = useState(null);
  const isStudent = user.role === "STUDENT";

  useEffect(() => {
    api.course(id).then(setCourse).catch((e) => setMessage({ type: "error", text: e.message }));
    if (isStudent) {
      api.isEnrolled(user.id, id).then((r) => setEnrolled(r.enrolled)).catch(() => {});
    }
  }, [id]);

  const enroll = async () => {
    try {
      await api.enroll(course.id);
      setEnrolled(true);
      setMessage({ type: "success", text: "You are enrolled in this course." });
    } catch (e) {
      setMessage({ type: "error", text: e.message });
    }
  };

  return (
    <>
      <Link to="/" className="back">Back to courses</Link>
      {message && <p className={`notice ${message.type}`}>{message.text}</p>}
      {course && (
        <div className="detail">
          <section className={`detail-hero tone-${tone(course.category)}`}>
            <div>
              <span className="chip">{course.category}</span>
              <h1>{course.title}</h1>
              <p>{course.description}</p>
            </div>
            <span className="mono">{initials(course.title)}</span>
          </section>

          <aside className="enroll-box">
            <p className="price">{rupees(course.fee)}</p>
            <dl>
              <dt>Duration</dt><dd>{course.duration || "Not set"}</dd>
              <dt>Trainer</dt><dd>{course.trainer || "Not set"}</dd>
            </dl>
            {isStudent ? (
              <button onClick={enroll} disabled={enrolled}>
                {enrolled ? "You are enrolled" : "Enroll in this course"}
              </button>
            ) : (
              <p className="hint">Log in with a student account to enroll.</p>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
