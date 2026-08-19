import { useEffect, useState } from "react";
import api from "../services/api";

function QuizManagement() {
  const [quizzes, setQuizzes] = useState([]);
  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    categoryId: "",
    difficulty: "BEGINNER",
    duration: "",
    passingScore: "",
    maxAttempts: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const fetchQuizzes = async () => {
    try {
      const response = await api.get("/quizzes");
      setQuizzes(response.data);
    } catch (error) {
      console.error("Failed to load quizzes:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get("/categories");

      const activeCategories = response.data.filter(
        (category) => category.active
      );

      setCategories(activeCategories);
    } catch (error) {
      console.error("Failed to load categories:", error);
    }
  };

  useEffect(() => {
    fetchQuizzes();
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      categoryId: "",
      difficulty: "BEGINNER",
      duration: "",
      passingScore: "",
      maxAttempts: "",
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      categoryId: Number(formData.categoryId),
      duration: Number(formData.duration),
      passingScore: Number(formData.passingScore),
      maxAttempts: Number(formData.maxAttempts),
    };

    try {
      if (editingId) {
        await api.put(`/quizzes/${editingId}`, payload);
        setMessage("Quiz updated successfully.");
      } else {
        await api.post("/quizzes", payload);
        setMessage("Quiz created successfully.");
      }

      resetForm();
      fetchQuizzes();
    } catch (error) {
      console.error("Quiz save failed:", error);

      setMessage(
        error.response?.data || "Failed to save quiz."
      );
    }
  };

  const handleEdit = (quiz) => {
    setEditingId(quiz.id);

    setFormData({
      title: quiz.title,
      description: quiz.description || "",
      categoryId: quiz.categoryId,
      difficulty: quiz.difficulty,
      duration: quiz.duration,
      passingScore: quiz.passingScore,
      maxAttempts: quiz.maxAttempts,
    });

    setMessage("");
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/quizzes/${id}`);

      setMessage("Quiz deleted successfully.");
      fetchQuizzes();
    } catch (error) {
      console.error("Delete failed:", error);

      setMessage(
        error.response?.data || "Failed to delete quiz."
      );
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(
        `/quizzes/${id}/status?status=${status}`
      );

      setMessage(`Quiz status changed to ${status}.`);
      fetchQuizzes();
    } catch (error) {
      console.error("Status update failed:", error);

      setMessage(
        error.response?.data ||
          "Failed to change quiz status."
      );
    }
  };

  return (
    <div>
      <h1>Quiz Management</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Quiz title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Quiz description"
          value={formData.description}
          onChange={handleChange}
        />

        <select
          name="categoryId"
          value={formData.categoryId}
          onChange={handleChange}
          required
        >
          <option value="">Select Subject</option>

          {categories.map((category) => (
            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>
          ))}
        </select>

        <select
          name="difficulty"
          value={formData.difficulty}
          onChange={handleChange}
        >
          <option value="BEGINNER">Beginner</option>
          <option value="INTERMEDIATE">
            Intermediate
          </option>
          <option value="ADVANCED">Advanced</option>
        </select>

        <input
          type="number"
          name="duration"
          placeholder="Duration in minutes"
          value={formData.duration}
          onChange={handleChange}
          min="1"
          required
        />

        <input
          type="number"
          name="passingScore"
          placeholder="Passing percentage"
          value={formData.passingScore}
          onChange={handleChange}
          min="0"
          max="100"
          required
        />

        <input
          type="number"
          name="maxAttempts"
          placeholder="Maximum attempts"
          value={formData.maxAttempts}
          onChange={handleChange}
          min="1"
          required
        />

        <button type="submit">
          {editingId ? "Update Quiz" : "Create Quiz"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </form>

      {message && <p>{message}</p>}

      <h2>All Quizzes</h2>

      {quizzes.length === 0 ? (
        <p>No quizzes created yet.</p>
      ) : (
        quizzes.map((quiz) => (
          <div key={quiz.id}>
            <h3>{quiz.title}</h3>

            <p>{quiz.description}</p>

            <p>
              Subject: {quiz.categoryName}
            </p>

            <p>
              Difficulty: {quiz.difficulty}
            </p>

            <p>
              Duration: {quiz.duration} minutes
            </p>

            <p>
              Passing Score: {quiz.passingScore}%
            </p>

            <p>
              Maximum Attempts: {quiz.maxAttempts}
            </p>

            <p>
              Status: {quiz.status}
            </p>

            <button onClick={() => handleEdit(quiz)}>
              Edit
            </button>

            {quiz.status !== "PUBLISHED" && (
              <button
                onClick={() =>
                  handleStatusChange(
                    quiz.id,
                    "PUBLISHED"
                  )
                }
              >
                Publish
              </button>
            )}

            {quiz.status === "PUBLISHED" && (
              <button
                onClick={() =>
                  handleStatusChange(
                    quiz.id,
                    "UNPUBLISHED"
                  )
                }
              >
                Unpublish
              </button>
            )}

            <button
              onClick={() => handleDelete(quiz.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default QuizManagement;