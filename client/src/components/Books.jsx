import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import "../css/Book.css"; // ❌ this is wrong if the file is in src/css

axios.defaults.withCredentials = true;

const Books = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // form
  const [course, setCourse] = useState("");
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [estHours, setEstHours] = useState(2);
  const [difficulty, setDifficulty] = useState(3);

  const fetchItems = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("http://localhost:3001/assignments");
      setItems(res.data?.items || []);
    } catch (err) {
      console.log(err);
      setError("Failed to load assignments. Are you logged in?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const weeklySummary = useMemo(() => {
    const now = new Date();
    const in7 = new Date();
    in7.setDate(now.getDate() + 7);

    const dueThisWeek = items.filter((a) => {
      const d = new Date(a.dueDate);
      return d >= now && d <= in7 && a.status !== "done";
    });

    const hours = dueThisWeek.reduce((sum, a) => sum + Number(a.estHours || 0), 0);

    return { count: dueThisWeek.length, hours };
  }, [items]);

  const overload = weeklySummary.hours >= 20;

  const addAssignment = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("http://localhost:3001/assignments", {
        course,
        title,
        dueDate,
        estHours: Number(estHours),
        difficulty: Number(difficulty),
      });

      setCourse("");
      setTitle("");
      setDueDate("");
      setEstHours(2);
      setDifficulty(3);

      fetchItems();
    } catch (err) {
      console.log(err);
      setError(err?.response?.data?.message || "Failed to add assignment.");
    }
  };

  const setStatus = async (id, status) => {
    try {
      await axios.patch(`http://localhost:3001/assignments/${id}`, { status });
      fetchItems();
    } catch (err) {
      console.log(err);
      setError("Failed to update status.");
    }
  };

  const removeItem = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/assignments/${id}`);
      fetchItems();
    } catch (err) {
      console.log(err);
      setError("Failed to delete.");
    }
  };

  return (
    <div className="planner-page">
      <div className="planner-header">
        <div>
          <h1 className="planner-title">Planner</h1>
          <p className="planner-subtitle">
            Track assignments, estimate hours, and prevent overload.
          </p>
        </div>
        <button className="planner-btn" onClick={fetchItems}>Refresh</button>
      </div>

      {error && <div className="planner-banner error">{error}</div>}
      {loading && <div className="planner-banner">Loading…</div>}

      {!loading && (
        <>
          <div className="planner-grid">
            <div className="card">
              <div className="card-label">Due in 7 days</div>
              <div className="card-value">{weeklySummary.count}</div>
            </div>
            <div className={`card ${overload ? "warn" : ""}`}>
              <div className="card-label">Estimated hours (7 days)</div>
              <div className="card-value">{weeklySummary.hours.toFixed(1)}h</div>
              <div className="card-note">
                {overload ? "Overload risk — consider spreading work earlier." : "Looks manageable."}
              </div>
            </div>
          </div>

          <div className="planner-two-col">
            <div className="panel">
              <h2 className="panel-title">Add Assignment</h2>

              <form onSubmit={addAssignment} className="form">
                <label>Course</label>
                <input value={course} onChange={(e) => setCourse(e.target.value)} placeholder="CPS710" required />

                <label>Title</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Lab 2" required />

                <label>Due Date</label>
                <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />

                <label>Estimated Hours</label>
                <input type="number" min="0" step="0.5" value={estHours} onChange={(e) => setEstHours(e.target.value)} />

                <label>Difficulty (1–5)</label>
                <input type="number" min="1" max="5" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} />

                <button className="planner-btn primary" type="submit">Add</button>
              </form>
            </div>

            <div className="panel">
              <h2 className="panel-title">Your Assignments</h2>

              {items.length === 0 ? (
                <p className="empty">No assignments yet. Add your first one.</p>
              ) : (
                <div className="list">
                  {items.map((a) => (
                    <div className="list-item" key={a._id}>
                      <div className="li-main">
                        <div className="li-title">
                          <strong>{a.course}</strong> — {a.title}
                        </div>
                        <div className="li-meta">
                          Due: {new Date(a.dueDate).toLocaleDateString()} • {a.estHours}h • Diff {a.difficulty}/5
                        </div>
                      </div>

                      <div className="li-actions">
                        <select value={a.status} onChange={(e) => setStatus(a._id, e.target.value)}>
                          <option value="not_started">Not started</option>
                          <option value="in_progress">In progress</option>
                          <option value="done">Done</option>
                        </select>
                        <button className="danger" onClick={() => removeItem(a._id)}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Books;
