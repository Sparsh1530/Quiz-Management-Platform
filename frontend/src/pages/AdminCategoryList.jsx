import React, { useEffect, useState } from "react";
import api from "../services/api";

const AdminCategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await api.get("/categories");
      setCategories(response.data || []);
    } catch (err) {
      console.error("Failed to fetch categories", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      const response = await api.post("/categories", { name, description, active: true });
      setCategories([...categories, response.data]);
      setName("");
      setDescription("");
      setMessage("Category created successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Failed to create category", err);
      setMessage("Error creating category.");
    }
  };

  if (loading) return <div style={{ padding: "32px" }}>Loading categories...</div>;

  return (
    <div style={{ padding: "32px 24px", maxWidth: "1000px", margin: "0 auto", fontFamily: "Segoe UI, sans-serif" }}>
      <h2>📁 Manage Subject Categories</h2>
      <p style={{ color: "#64748b" }}>Create and manage subject categories for assessments.</p>

      {message && <div style={{ padding: "10px", backgroundColor: "#e0e7ff", color: "#3730a3", borderRadius: "6px", marginBottom: "20px" }}>{message}</div>}

      {/* Category Creation Form */}
      <div style={{ backgroundColor: "#ffffff", padding: "20px", borderRadius: "10px", border: "1px solid #e2e8f0", marginBottom: "32px" }}>
        <h3>Add New Subject Category</h3>
        <form onSubmit={handleCreateCategory} style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "bold", marginBottom: "4px" }}>Subject Name</label>
            <input
              type="text"
              placeholder="e.g. Operating Systems"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "bold", marginBottom: "4px" }}>Description</label>
            <input
              type="text"
              placeholder="e.g. Process Management, CPU Scheduling & Memory"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }}
            />
          </div>

          <button
            type="submit"
            style={{ width: "fit-content", padding: "10px 20px", backgroundColor: "#4f46e5", color: "#fff", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", marginTop: "8px" }}
          >
            + Create Category
          </button>
        </form>
      </div>

      {/* Category Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "#ffffff", borderRadius: "8px", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
        <thead>
          <tr style={{ backgroundColor: "#f8fafc", textAlign: "left", borderBottom: "2px solid #e2e8f0" }}>
            <th style={{ padding: "12px 16px" }}>ID</th>
            <th style={{ padding: "12px 16px" }}>Subject</th>
            <th style={{ padding: "12px 16px" }}>Description</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
              <td style={{ padding: "12px 16px", fontWeight: "bold" }}>{cat.id}</td>
              <td style={{ padding: "12px 16px", color: "#4f46e5", fontWeight: "bold" }}>{cat.name}</td>
              <td style={{ padding: "12px 16px", color: "#64748b" }}>{cat.description || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminCategoryList;