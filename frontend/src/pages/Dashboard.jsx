import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { tasksApi } from "../services/api.js";

const emptyForm = { title: "", description: "", completed: false };

export default function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  }, []);

  const loadTasks = async () => {
    setError("");
    setLoading(true);
    try {
      const { data } = await tasksApi.getAll();
      setTasks(data);
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load tasks");
      if (err.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (editingId) {
        const { data } = await tasksApi.update(editingId, form);
        setTasks(tasks.map((task) => (task.id === editingId ? data : task)));
      } else {
        const { data } = await tasksApi.create(form);
        setTasks([data, ...tasks]);
      }
      resetForm();
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to save task");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setForm({
      title: task.title,
      description: task.description || "",
      completed: task.completed,
    });
  };

  const handleDelete = async (taskId) => {
    const confirmed = window.confirm("Delete this task?");
    if (!confirmed) return;

    try {
      await tasksApi.remove(taskId);
      setTasks(tasks.filter((task) => task.id !== taskId));
      if (editingId === taskId) resetForm();
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to delete task");
    }
  };

  const toggleCompleted = async (task) => {
    try {
      const { data } = await tasksApi.update(task.id, {
        completed: !task.completed,
      });
      setTasks(tasks.map((item) => (item.id === task.id ? data : item)));
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to update task");
    }
  };

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <h1>TaskFlow</h1>
          <p>{user ? `Welcome, ${user.full_name}` : "Welcome"}</p>
        </div>
        <button className="secondary-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {error && <div className="alert error">{error}</div>}

      <section className="dashboard-grid">
        <form className="task-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Task" : "Add Task"}</h2>

          <label>
            Title
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              maxLength="200"
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="5"
            />
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              name="completed"
              checked={form.completed}
              onChange={handleChange}
            />
            Completed
          </label>

          <div className="form-actions">
            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Update Task" : "Add Task"}
            </button>
            {editingId && (
              <button type="button" className="secondary-button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <section className="task-list">
          <div className="list-header">
            <h2>Task List</h2>
            <span>{tasks.length} total</span>
          </div>

          {loading ? (
            <div className="empty-state">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="empty-state">No tasks yet. Add your first task.</div>
          ) : (
            <div className="tasks">
              {tasks.map((task) => (
                <article className="task-card" key={task.id}>
                  <div className="task-main">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleCompleted(task)}
                      aria-label={`Mark ${task.title} as completed`}
                    />
                    <div>
                      <h3 className={task.completed ? "done" : ""}>{task.title}</h3>
                      {task.description && <p>{task.description}</p>}
                      <small>
                        Created {new Date(task.created_at).toLocaleString()}
                      </small>
                    </div>
                  </div>
                  <div className="task-actions">
                    <button className="secondary-button" onClick={() => handleEdit(task)}>
                      Edit
                    </button>
                    <button className="danger-button" onClick={() => handleDelete(task.id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}
