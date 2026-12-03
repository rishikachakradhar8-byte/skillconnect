import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveUser } from "../api";

export default function Auth({ mode, onAuth }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const validate = () => {
    const e = {};
    if (isRegister && !form.name.trim()) e.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage(null);
    if (!validate()) return;
    try {
      const user = isRegister ? await api.register(form) : await api.login(form);
      saveUser(user);
      onAuth(user);
      navigate(user.role === "ADMIN" ? "/admin" : "/");
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  };

  return (
    <div className="auth">
      <section className="auth-side">
        <h1>{isRegister ? "Your next skill is one course away." : "Welcome back."}</h1>
        <ul>
          <li>Browse courses by name or category</li>
          <li>Enroll in one click</li>
          <li>Keep all your enrollments in one place</li>
        </ul>
      </section>

      <form className="auth-form" onSubmit={submit} noValidate>
        <h2>{isRegister ? "Create your account" : "Log in"}</h2>
        {message && <p className={`notice ${message.type}`}>{message.text}</p>}

        {isRegister && (
          <label>Name
            <input value={form.name} onChange={set("name")} autoComplete="name" />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>
        )}
        <label>Email
          <input type="email" value={form.email} onChange={set("email")} autoComplete="email" />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
        <label>Password
          <input type="password" value={form.password} onChange={set("password")}
                 autoComplete={isRegister ? "new-password" : "current-password"} />
          {errors.password && <span className="field-error">{errors.password}</span>}
        </label>

        <button type="submit">{isRegister ? "Register" : "Log in"}</button>
        <p className="hint">
          {isRegister ? <>Already registered? <Link to="/login">Log in</Link></>
                      : <>New here? <Link to="/register">Create an account</Link></>}
        </p>
        {!isRegister && <p className="hint">Admin demo login: admin@skillconnect.com / admin123</p>}
      </form>
    </div>
  );
}
