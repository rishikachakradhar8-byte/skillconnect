// All backend calls live here. Each microservice has its own port.
const AUTH = (import.meta.env.VITE_AUTH_URL || "http://localhost:8081") + "/api/auth";
const COURSES = (import.meta.env.VITE_COURSE_URL || "http://localhost:8082") + "/api/courses";
const ENROLL = (import.meta.env.VITE_ENROLL_URL || "http://localhost:8083") + "/api/enrollments";

export const getUser = () => JSON.parse(localStorage.getItem("user") || "null");
export const saveUser = (u) => localStorage.setItem("user", JSON.stringify(u));
export const clearUser = () => localStorage.removeItem("user");

async function request(url, options = {}) {
  const user = getUser();
  let res;
  try {
    res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(user ? { Authorization: `Bearer ${user.token}` } : {}),
      },
    });
  } catch {
    throw new Error("Cannot reach the server. Check that the backend services are running.");
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || "Something went wrong. Please try again.");
  return data;
}

const body = (b) => JSON.stringify(b);

export const api = {
  register: (b) => request(`${AUTH}/register`, { method: "POST", body: body(b) }),
  login: (b) => request(`${AUTH}/login`, { method: "POST", body: body(b) }),

  courses: (search = "") => request(`${COURSES}?search=${encodeURIComponent(search)}`),
  course: (id) => request(`${COURSES}/${id}`),
  addCourse: (b) => request(COURSES, { method: "POST", body: body(b) }),
  updateCourse: (id, b) => request(`${COURSES}/${id}`, { method: "PUT", body: body(b) }),
  deleteCourse: (id) => request(`${COURSES}/${id}`, { method: "DELETE" }),

  enroll: (courseId) => request(ENROLL, { method: "POST", body: body({ courseId }) }),
  myEnrollments: (studentId) => request(`${ENROLL}/student/${studentId}`),
  isEnrolled: (studentId, courseId) => request(`${ENROLL}/check/${studentId}/${courseId}`),
};
