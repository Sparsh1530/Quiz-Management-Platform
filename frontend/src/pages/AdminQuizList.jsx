import React, { useEffect, useState } from "react";
import api from "../services/api";

const AdminQuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    categoryId: "",
    difficulty: "BEGINNER",
    duration: "",
    passingScore: "",
    maxAttempts: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [quizResponse, categoryResponse] = await Promise.all([
        api.get("/quizzes"),
        api.get("/categories"),
      ]);

      setQuizzes(quizResponse.data || []);
      setCategories(categoryResponse.data || []);
    } catch (err) {
      console.error("Failed to load quiz data:", err);
      setError("Failed to load quizzes or categories.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      categoryId: "",
      difficulty: "BEGINNER",
      duration: "",
      passingScore: "",
      maxAttempts: "",
    });

    setEditingQuiz(null);
  };

  const openCreateModal = () => {
    resetForm();
    setError("");
    setMessage("");
    setShowModal(true);
  };

  const openEditModal = (quiz) => {
    setEditingQuiz(quiz);

    setForm({
      title: quiz.title || "",
      description: quiz.description || "",
      categoryId: quiz.categoryId || "",
      difficulty: quiz.difficulty || "BEGINNER",
      duration: quiz.duration || "",
      passingScore: quiz.passingScore || "",
      maxAttempts: quiz.maxAttempts || "",
    });

    setError("");
    setMessage("");
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    resetForm();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      categoryId: Number(form.categoryId),
      difficulty: form.difficulty,
      duration: Number(form.duration),
      passingScore: Number(form.passingScore),
      maxAttempts: Number(form.maxAttempts),
    };

    try {
      if (editingQuiz) {
        const response = await api.put(
          `/quizzes/${editingQuiz.id}`,
          payload
        );

        setQuizzes((prev) =>
          prev.map((quiz) =>
            quiz.id === editingQuiz.id
              ? response.data
              : quiz
          )
        );

        setMessage("Quiz updated successfully.");
      } else {
        const response = await api.post("/quizzes", payload);

        setQuizzes((prev) => [...prev, response.data]);

        setMessage("Quiz created successfully.");
      }

      setShowModal(false);
      resetForm();
    } catch (err) {
      console.error("Failed to save quiz:", err);

      setError(
        err.response?.data?.message ||
          "Failed to save quiz. Please check the form."
      );
    } finally {
      setSaving(false);
    }
  };

  const togglePublishStatus = async (quizId, currentStatus) => {
    try {
      const newStatus =
        currentStatus === "PUBLISHED"
          ? "DRAFT"
          : "PUBLISHED";

      const response = await api.patch(
        `/quizzes/${quizId}/status?status=${newStatus}`
      );

      setQuizzes((prev) =>
        prev.map((quiz) =>
          quiz.id === quizId
            ? response.data
            : quiz
        )
      );

      setMessage(
        newStatus === "PUBLISHED"
          ? "Quiz published successfully."
          : "Quiz moved back to draft."
      );
    } catch (err) {
      console.error("Failed to update quiz status:", err);

      setError("Failed to update quiz status.");
    }
  };

  const deleteQuiz = async (quizId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this quiz?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/quizzes/${quizId}`);

      setQuizzes((prev) =>
        prev.filter((quiz) => quiz.id !== quizId)
      );

      setMessage("Quiz deleted successfully.");
    } catch (err) {
      console.error("Failed to delete quiz:", err);

      setError("Failed to delete quiz.");
    }
  };

  if (loading) {
    return (
      <div style={pageStyle}>
        <div style={loadingStyle}>
          Loading quizzes...
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>

      {/* Header */}
      <div style={headerStyle}>
        <div>
          <h1 style={titleStyle}>
            📝 Manage Quizzes
          </h1>

          <p style={subtitleStyle}>
            Create, edit, publish, and manage assessments.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          style={primaryButtonStyle}
        >
          + Create Quiz
        </button>
      </div>

      {/* Messages */}
      {message && (
        <div style={successStyle}>
          {message}
        </div>
      )}

      {error && (
        <div style={errorStyle}>
          {error}
        </div>
      )}

      {/* Quiz Table */}
      <div style={tableContainerStyle}>
        <table style={tableStyle}>

          <thead>
            <tr style={tableHeaderStyle}>
              <th style={thStyle}>Quiz</th>
              <th style={thStyle}>Subject</th>
              <th style={thStyle}>Difficulty</th>
              <th style={thStyle}>Duration</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>

          <tbody>

            {quizzes.map((quiz) => (
              <tr key={quiz.id} style={rowStyle}>

                <td style={tdStyle}>
                  <div style={quizTitleStyle}>
                    {quiz.title}
                  </div>

                  <div style={descriptionStyle}>
                    {quiz.description || "No description"}
                  </div>
                </td>

                <td style={tdStyle}>
                  {quiz.categoryName || "General"}
                </td>

                <td style={tdStyle}>
                  <span style={difficultyStyle(quiz.difficulty)}>
                    {quiz.difficulty}
                  </span>
                </td>

                <td style={tdStyle}>
                  {quiz.duration} mins
                </td>

                <td style={tdStyle}>
                  <span style={statusStyle(quiz.status)}>
                    {quiz.status}
                  </span>
                </td>

                <td style={actionsStyle}>

                  <button
                    onClick={() => openEditModal(quiz)}
                    style={smallButtonStyle}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      togglePublishStatus(
                        quiz.id,
                        quiz.status
                      )
                    }
                    style={
                      quiz.status === "PUBLISHED"
                        ? unpublishButtonStyle
                        : publishButtonStyle
                    }
                  >
                    {quiz.status === "PUBLISHED"
                      ? "Unpublish"
                      : "Publish"}
                  </button>

                  <button
                    onClick={() => deleteQuiz(quiz.id)}
                    style={deleteButtonStyle}
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}

            {quizzes.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  style={emptyStyle}
                >
                  <div style={{ fontSize: "40px" }}>
                    📝
                  </div>

                  <strong>No quizzes yet</strong>

                  <p>
                    Create your first assessment to get started.
                  </p>

                  <button
                    onClick={openCreateModal}
                    style={primaryButtonStyle}
                  >
                    + Create Quiz
                  </button>
                </td>
              </tr>
            )}

          </tbody>

        </table>
      </div>

      {/* CREATE / EDIT MODAL */}
      {showModal && (
        <div style={overlayStyle}>

          <div style={modalStyle}>

            <div style={modalHeaderStyle}>

              <div>
                <h2 style={{ margin: 0 }}>
                  {editingQuiz
                    ? "Edit Quiz"
                    : "Create New Quiz"}
                </h2>

                <p style={subtitleStyle}>
                  {editingQuiz
                    ? "Update assessment details."
                    : "Configure your new assessment."}
                </p>
              </div>

              <button
                onClick={closeModal}
                style={closeButtonStyle}
              >
                ×
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              style={formStyle}
            >

              <div>
                <label style={labelStyle}>
                  Quiz Title
                </label>

                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Java Fundamentals"
                  required
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe this assessment..."
                  rows="3"
                  style={inputStyle}
                />
              </div>

              <div style={twoColumnStyle}>

                <div>
                  <label style={labelStyle}>
                    Subject
                  </label>

                  <select
                    name="categoryId"
                    value={form.categoryId}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                  >
                    <option value="">
                      Select subject
                    </option>

                    {categories.map((category) => (
                      <option
                        key={category.id}
                        value={category.id}
                      >
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>
                    Difficulty
                  </label>

                  <select
                    name="difficulty"
                    value={form.difficulty}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                  >
                    <option value="BEGINNER">
                      Beginner
                    </option>

                    <option value="INTERMEDIATE">
                      Intermediate
                    </option>

                    <option value="ADVANCED">
                      Advanced
                    </option>
                  </select>
                </div>

              </div>

              <div style={threeColumnStyle}>

                <div>
                  <label style={labelStyle}>
                    Duration (mins)
                  </label>

                  <input
                    type="number"
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    min="1"
                    required
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Passing Score (%)
                  </label>

                  <input
                    type="number"
                    name="passingScore"
                    value={form.passingScore}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    required
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Max Attempts
                  </label>

                  <input
                    type="number"
                    name="maxAttempts"
                    value={form.maxAttempts}
                    onChange={handleChange}
                    min="1"
                    required
                    style={inputStyle}
                  />
                </div>

              </div>

              <div style={modalActionsStyle}>

                <button
                  type="button"
                  onClick={closeModal}
                  style={cancelButtonStyle}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  style={primaryButtonStyle}
                >
                  {saving
                    ? "Saving..."
                    : editingQuiz
                    ? "Update Quiz"
                    : "Create Quiz"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
};


/* ================= STYLES ================= */

const pageStyle = {
  padding: "32px 24px",
  maxWidth: "1200px",
  margin: "0 auto",
  fontFamily: "Segoe UI, sans-serif",
};

const loadingStyle = {
  padding: "40px",
  textAlign: "center",
  color: "#64748b",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "28px",
  gap: "20px",
};

const titleStyle = {
  margin: 0,
  fontSize: "28px",
  color: "#0f172a",
};

const subtitleStyle = {
  color: "#64748b",
  margin: "6px 0 0",
};

const primaryButtonStyle = {
  padding: "11px 18px",
  backgroundColor: "#4f46e5",
  color: "#ffffff",
  border: "none",
  borderRadius: "8px",
  fontWeight: "600",
  cursor: "pointer",
};

const successStyle = {
  padding: "12px 16px",
  marginBottom: "20px",
  backgroundColor: "#dcfce7",
  color: "#166534",
  borderRadius: "8px",
};

const errorStyle = {
  padding: "12px 16px",
  marginBottom: "20px",
  backgroundColor: "#fee2e2",
  color: "#991b1b",
  borderRadius: "8px",
};

const tableContainerStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  overflow: "hidden",
  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

const tableHeaderStyle = {
  backgroundColor: "#f8fafc",
  borderBottom: "1px solid #e2e8f0",
};

const thStyle = {
  padding: "14px 16px",
  textAlign: "left",
  fontSize: "12px",
  textTransform: "uppercase",
  color: "#64748b",
};

const rowStyle = {
  borderBottom: "1px solid #f1f5f9",
};

const tdStyle = {
  padding: "16px",
  color: "#334155",
};

const quizTitleStyle = {
  fontWeight: "700",
  color: "#0f172a",
};

const descriptionStyle = {
  fontSize: "12px",
  color: "#94a3b8",
  marginTop: "4px",
};

const difficultyStyle = (difficulty) => ({
  padding: "4px 8px",
  borderRadius: "6px",
  fontSize: "11px",
  fontWeight: "700",
  backgroundColor:
    difficulty === "ADVANCED"
      ? "#fee2e2"
      : difficulty === "INTERMEDIATE"
      ? "#fef3c7"
      : "#dcfce7",
  color:
    difficulty === "ADVANCED"
      ? "#991b1b"
      : difficulty === "INTERMEDIATE"
      ? "#92400e"
      : "#166534",
});

const statusStyle = (status) => ({
  padding: "5px 9px",
  borderRadius: "6px",
  fontSize: "11px",
  fontWeight: "700",
  backgroundColor:
    status === "PUBLISHED"
      ? "#dcfce7"
      : "#fef3c7",
  color:
    status === "PUBLISHED"
      ? "#166534"
      : "#92400e",
});

const actionsStyle = {
  padding: "12px 16px",
  display: "flex",
  gap: "6px",
  flexWrap: "wrap",
};

const smallButtonStyle = {
  padding: "6px 10px",
  border: "1px solid #cbd5e1",
  backgroundColor: "#ffffff",
  color: "#334155",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
};

const publishButtonStyle = {
  ...smallButtonStyle,
  backgroundColor: "#16a34a",
  color: "#ffffff",
  border: "none",
};

const unpublishButtonStyle = {
  ...smallButtonStyle,
  backgroundColor: "#f1f5f9",
};

const deleteButtonStyle = {
  ...smallButtonStyle,
  backgroundColor: "#fee2e2",
  color: "#b91c1c",
  border: "none",
};

const emptyStyle = {
  padding: "50px",
  textAlign: "center",
  color: "#64748b",
};

const overlayStyle = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(15,23,42,0.55)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  zIndex: 1000,
};

const modalStyle = {
  width: "100%",
  maxWidth: "650px",
  maxHeight: "90vh",
  overflowY: "auto",
  backgroundColor: "#ffffff",
  borderRadius: "14px",
  padding: "28px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
};

const modalHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: "24px",
};

const closeButtonStyle = {
  border: "none",
  background: "transparent",
  fontSize: "28px",
  color: "#64748b",
  cursor: "pointer",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "18px",
};

const labelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: "600",
  color: "#334155",
  marginBottom: "6px",
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  border: "1px solid #cbd5e1",
  borderRadius: "7px",
  boxSizing: "border-box",
  fontSize: "14px",
  outline: "none",
};

const twoColumnStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "16px",
};

const threeColumnStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: "16px",
};

const modalActionsStyle = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "10px",
  marginTop: "10px",
  paddingTop: "18px",
  borderTop: "1px solid #e2e8f0",
};

const cancelButtonStyle = {
  padding: "10px 18px",
  backgroundColor: "#f1f5f9",
  color: "#334155",
  border: "none",
  borderRadius: "7px",
  fontWeight: "600",
  cursor: "pointer",
};

export default AdminQuizList;