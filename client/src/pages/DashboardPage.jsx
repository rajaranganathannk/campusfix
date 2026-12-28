import { useEffect, useState } from "react";
import { apiRequest } from "../api.js";

const CATEGORIES = ["Hostel", "Wi-Fi", "Classroom", "Electrical", "Plumbing", "Other"];
const STATUSES = ["pending", "in-progress", "resolved"];

export default function DashboardPage({ user, onLogout }) {
  const [complaints, setComplaints] = useState([]);
  const [filters, setFilters] = useState({ status: "", category: "" });
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [remarkDraft, setRemarkDraft] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Wi-Fi",
    location: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const isAdmin = user.role === "admin";

  async function loadComplaints() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.status) params.set("status", filters.status);
      if (filters.category) params.set("category", filters.category);
      const query = params.toString() ? `?${params.toString()}` : "";
      const data = await apiRequest(`/complaints${query}`);
      setComplaints(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadComplaints();
  }, [filters.status, filters.category]);

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await apiRequest("/complaints", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setForm({ title: "", description: "", category: "Wi-Fi", location: "" });
      setMessage("Submitted. Admin will review it soon.");
      loadComplaints();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdate(id, updates) {
    setError("");
    setMessage("");
    try {
      await apiRequest(`/complaints/${id}`, {
        method: "PATCH",
        body: JSON.stringify(updates),
      });
      setMessage("Complaint updated.");
      loadComplaints();
    } catch (err) {
      setError(err.message);
    }
  }

  async function saveRemark(id) {
    await handleUpdate(id, { adminRemarks: remarkDraft });
    setEditingId(null);
    setRemarkDraft("");
  }

  async function handleDelete(id) {
    setError("");
    setMessage("");
    try {
      await apiRequest(`/complaints/${id}`, { method: "DELETE" });
      setMessage("Complaint deleted.");
      loadComplaints();
    } catch (err) {
      setError(err.message);
    }
  }

  const visibleComplaints = complaints.filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q)
    );
  });

  return (
    <div className="container">
      <header className="topbar">
        <div>
          <h1>CampusFix</h1>
          <p className="subtitle">
            Welcome, <strong>{user.name}</strong> ({user.role})
          </p>
        </div>
        <button onClick={onLogout} className="btn secondary">
          Logout
        </button>
      </header>

      {error && <div className="alert error">{error}</div>}
      {message && <div className="alert success">{message}</div>}

      {!isAdmin && (
        <section className="card">
          <h2>Submit a Complaint</h2>
          <form onSubmit={handleCreate} className="form grid-form">
            <label>
              Title
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Fan not working in IT Dept Lab 2"
              />
            </label>
            <label>
              Category
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className="full-width">
              Location
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. Main Block, 2nd Floor / Boys Hostel"
              />
            </label>
            <label className="full-width">
              Description
              <textarea
                required
                rows="3"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="What happened and since when?"
              />
            </label>
            <div className="full-width">
              <button type="submit" className="btn primary">
                Submit Complaint
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="card">
        <div className="section-header">
          <h2>{isAdmin ? "All Campus Complaints" : "My Complaints"}</h2>
          <div className="filters">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or location..."
            />
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">All Statuses</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <p className="muted">Loading complaints...</p>
        ) : visibleComplaints.length === 0 ? (
          <p className="muted">No complaints found.</p>
        ) : (
          <div className="complaint-list">
            {visibleComplaints.map((c) => (
              <div key={c._id} className="complaint-item">
                <div className="complaint-top">
                  <div>
                    <h3>{c.title}</h3>
                    <p className="meta">
                      {c.category} • {c.location}
                      {isAdmin && c.createdBy ? ` • By ${c.createdBy.name}` : ""}
                    </p>
                  </div>
                  <span className={`badge ${c.status}`}>{c.status}</span>
                </div>
                <p className="desc">{c.description}</p>
                {c.adminRemarks && (
                  <p className="remarks">
                    <strong>Admin remarks:</strong> {c.adminRemarks}
                  </p>
                )}

                {isAdmin && editingId === c._id && (
                  <div className="actions">
                    <input
                      type="text"
                      value={remarkDraft}
                      onChange={(e) => setRemarkDraft(e.target.value)}
                      placeholder="Write admin remark..."
                    />
                    <button
                      className="btn primary"
                      onClick={() => saveRemark(c._id)}
                    >
                      Save
                    </button>
                    <button
                      className="btn secondary"
                      onClick={() => {
                        setEditingId(null);
                        setRemarkDraft("");
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                )}

                <div className="actions">
                  {isAdmin && (
                    <>
                      <select
                        value={c.status}
                        onChange={(e) => handleUpdate(c._id, { status: e.target.value })}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <button
                        className="btn secondary"
                        onClick={() => {
                          setEditingId(c._id);
                          setRemarkDraft(c.adminRemarks || "");
                        }}
                      >
                        {c.adminRemarks ? "Edit Remark" : "Add Remark"}
                      </button>
                    </>
                  )}
                  <button
                    className="btn danger"
                    onClick={() => handleDelete(c._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}