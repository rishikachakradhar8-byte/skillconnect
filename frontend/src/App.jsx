import { useState } from "react";
import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import { getUser, clearUser } from "./api";
import Auth from "./pages/Auth";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import MyEnrollments from "./pages/MyEnrollments";
import Admin from "./pages/Admin";

export default function App() {
  const [user, setUser] = useState(getUser());
  const navigate = useNavigate();

  const logout = () => {
    clearUser();
    setUser(null);
    navigate("/login");
  };

  // Redirects to login if not logged in, and home if the role is wrong.
  const guard = (page, role) => {
    if (!user) return <Navigate to="/login" replace />;
    if (role && user.role !== role) return <Navigate to="/" replace />;
    return page;
  };

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand"><span className="logo" aria-hidden="true" />SkillConnect</Link>
        <nav>
          {user && <Link to="/">Courses</Link>}
          {user?.role === "STUDENT" && <Link to="/my-enrollments">My enrollments</Link>}
          {user?.role === "ADMIN" && <Link to="/admin">Manage courses</Link>}
          {user ? (
            <>
              <span className="who">{user.name} ({user.role.toLowerCase()})</span>
              <button className="ghost" onClick={logout}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </header>
      <main className="page">
        <Routes>
          <Route path="/login" element={<Auth mode="login" onAuth={setUser} />} />
          <Route path="/register" element={<Auth mode="register" onAuth={setUser} />} />
          <Route path="/" element={guard(<Courses />)} />
          <Route path="/courses/:id" element={guard(<CourseDetails user={user} />)} />
          <Route path="/my-enrollments" element={guard(<MyEnrollments user={user} />, "STUDENT")} />
          <Route path="/admin" element={guard(<Admin />, "ADMIN")} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
