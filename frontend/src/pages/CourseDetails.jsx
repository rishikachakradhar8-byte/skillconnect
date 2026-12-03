import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api";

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
    <div className="card narrow">
      <Link to="/" className="hint">Back to courses</Link>
      {message && <p className={`notice ${message.type}`}>{message.text}</p>}
      {course && (
        <>
          <span className="tag">{course.category}</span>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <dl>
            <dt>Duration</dt><dd>{course.duration}</dd>
            <dt>Trainer</dt><dd>{course.trainer}</dd>
            <dt>Fee</dt><dd>₹{course.fee}</dd>
          </dl>
          {isStudent && (
            <button onClick={enroll} disabled={enrolled}>
              {enrolled ? "Already enrolled" : "Enroll in this course"}
            </button>
          )}
        </>
      )}
    </div>
  );
}
