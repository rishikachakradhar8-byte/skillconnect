import { useEffect, useState } from "react";
import { api } from "../api";
import { tone, rupees } from "../util";

const empty = { title: "", category: "", description: "", duration: "", trainer: "", fee: "" };

export default function Admin() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);

  const load = () => api.courses().then(setCourses).catch((e) => setMessage({ type: "error", text: e.message }));
  useEffect(() => { load(); }, []);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.category.trim()) e.category = "Category is required";
    if (form.fee === "" || Number(form.fee) < 0) e.fee = "Enter a fee of 0 or more";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = { ...form, fee: Number(form.fee) };
    try {
      if (editingId) await api.updateCourse(editingId, payload);
      else await api.addCourse(payload);
      setMessage({ type: "success", text: editingId ? "Course updated." : "Course added." });
      setForm(empty);
      setEditingId(null);
      load();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  };

  const edit = (c) => {
    setEditingId(c.id);
    setForm({ title: c.title, category: c.category, description: c.description || "",
              duration: c.duration || "", trainer: c.trainer || "", fee: c.fee ?? "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (c) => {
    if (!window.confirm(`Delete "${c.title}"?`)) return;
    try {
      await api.deleteCourse(c.id);
      setMessage({ type: "success", text: "Course deleted." });
      load();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  };

  return (
    <>
      <h1 className="page-title">Manage courses</h1>
      {message && <p className={`notice ${message.type}`}>{message.text}</p>}

      <form className="card" onSubmit={save} noValidate>
        <h2>{editingId ? "Edit course" : "Add a course"}</h2>
        <div className="row">
          <label>Title
            <input value={form.title} onChange={set("title")} />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </label>
          <label>Category
            <input value={form.category} onChange={set("category")} />
            {errors.category && <span className="field-error">{errors.category}</span>}
          </label>
        </div>
        <label>Description
          <textarea rows="2" value={form.description} onChange={set("description")} />
        </label>
        <div className="row">
          <label>Duration<input value={form.duration} onChange={set("duration")} placeholder="e.g. 4 weeks" /></label>
          <label>Trainer<input value={form.trainer} onChange={set("trainer")} /></label>
          <label>Fee (₹)
            <input type="number" min="0" value={form.fee} onChange={set("fee")} />
            {errors.fee && <span className="field-error">{errors.fee}</span>}
          </label>
        </div>
        <div className="row">
          <button type="submit">{editingId ? "Save changes" : "Add course"}</button>
          {editingId && (
            <button type="button" className="ghost" onClick={() => { setEditingId(null); setForm(empty); }}>Cancel</button>
          )}
        </div>
      </form>

      <table>
        <thead><tr><th>Title</th><th>Category</th><th>Trainer</th><th>Fee</th><th></th></tr></thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.id}>
              <td><strong>{c.title}</strong></td><td><span className={`chip tone-${tone(c.category)}`}>{c.category}</span></td><td>{c.trainer}</td><td>{rupees(c.fee)}</td>
              <td className="actions">
                <button className="ghost" onClick={() => edit(c)}>Edit</button>
                <button className="danger" onClick={() => remove(c)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
