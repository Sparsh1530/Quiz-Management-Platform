import { useEffect, useState } from "react";
import api from "../services/api";

function QuestionManagement() {
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuizId, setSelectedQuizId] = useState("");
  const [questions, setQuestions] = useState([]);

  const [formData, setFormData] = useState({
    questionText: "",
    marks: 1,
    explanation: "",
    difficulty: "BEGINNER",
    options: [
      { optionText: "", correct: true },
      { optionText: "", correct: false },
      { optionText: "", correct: false },
      { optionText: "", correct: false },
    ],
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

  const fetchQuestions = async (quizId) => {
    try {
      const response = await api.get(
        `/quizzes/${quizId}/questions`
      );

      setQuestions(response.data);
    } catch (error) {
      console.error("Failed to load questions:", error);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  useEffect(() => {
    if (selectedQuizId) {
      fetchQuestions(selectedQuizId);
    } else {
      setQuestions([]);
    }
  }, [selectedQuizId]);

  const handleFieldChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleOptionTextChange = (index, value) => {
    const updatedOptions = [...formData.options];

    updatedOptions[index] = {
      ...updatedOptions[index],
      optionText: value,
    };

    setFormData({
      ...formData,
      options: updatedOptions,
    });
  };

  const handleCorrectOptionChange = (index) => {
    const updatedOptions = formData.options.map(
      (option, optionIndex) => ({
        ...option,
        correct: optionIndex === index,
      })
    );

    setFormData({
      ...formData,
      options: updatedOptions,
    });
  };

  const resetForm = () => {
    setEditingId(null);

    setFormData({
      questionText: "",
      marks: 1,
      explanation: "",
      difficulty: "BEGINNER",
      options: [
        { optionText: "", correct: true },
        { optionText: "", correct: false },
        { optionText: "", correct: false },
        { optionText: "", correct: false },
      ],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedQuizId) {
      setMessage("Please select a quiz first.");
      return;
    }

    const payload = {
      ...formData,
      marks: Number(formData.marks),
    };

    try {
      if (editingId) {
        await api.put(
          `/questions/${editingId}`,
          payload
        );

        setMessage("Question updated successfully.");
      } else {
        await api.post(
          `/quizzes/${selectedQuizId}/questions`,
          payload
        );

        setMessage("Question created successfully.");
      }

      resetForm();
      fetchQuestions(selectedQuizId);
    } catch (error) {
      console.error("Question save failed:", error);

      setMessage(
        error.response?.data ||
          "Failed to save question."
      );
    }
  };

  const handleEdit = (question) => {
    setEditingId(question.id);

    setFormData({
      questionText: question.questionText,
      marks: question.marks,
      explanation: question.explanation || "",
      difficulty: question.difficulty,
      options: question.options.map((option) => ({
        optionText: option.optionText,
        correct: option.correct,
      })),
    });

    setMessage("");
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/questions/${id}`);

      setMessage("Question deleted successfully.");

      fetchQuestions(selectedQuizId);
    } catch (error) {
      console.error("Question delete failed:", error);

      setMessage(
        error.response?.data ||
          "Failed to delete question."
      );
    }
  };

  return (
    <div>
      <h1>Question Management</h1>

      <select
        value={selectedQuizId}
        onChange={(e) =>
          setSelectedQuizId(e.target.value)
        }
      >
        <option value="">Select Quiz</option>

        {quizzes.map((quiz) => (
          <option
            key={quiz.id}
            value={quiz.id}
          >
            {quiz.title}
          </option>
        ))}
      </select>

      <form onSubmit={handleSubmit}>
        <textarea
          name="questionText"
          placeholder="Question text"
          value={formData.questionText}
          onChange={handleFieldChange}
          required
        />

        <input
          type="number"
          name="marks"
          min="1"
          value={formData.marks}
          onChange={handleFieldChange}
          required
        />

        <textarea
          name="explanation"
          placeholder="Explanation"
          value={formData.explanation}
          onChange={handleFieldChange}
        />

        <select
          name="difficulty"
          value={formData.difficulty}
          onChange={handleFieldChange}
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

        <h3>Options</h3>

        {formData.options.map((option, index) => (
          <div key={index}>
            <input
              type="radio"
              name="correctOption"
              checked={option.correct}
              onChange={() =>
                handleCorrectOptionChange(index)
              }
            />

            <input
              type="text"
              placeholder={`Option ${index + 1}`}
              value={option.optionText}
              onChange={(e) =>
                handleOptionTextChange(
                  index,
                  e.target.value
                )
              }
              required
            />
          </div>
        ))}

        <button type="submit">
          {editingId
            ? "Update Question"
            : "Add Question"}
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

      <h2>Questions</h2>

      {questions.length === 0 ? (
        <p>No questions available.</p>
      ) : (
        questions.map((question) => (
          <div key={question.id}>
            <h3>{question.questionText}</h3>

            <p>
              Marks: {question.marks}
            </p>

            <p>
              Difficulty: {question.difficulty}
            </p>

            <p>
              Explanation: {question.explanation}
            </p>

            <ul>
              {question.options.map((option) => (
                <li key={option.id}>
                  {option.optionText}
                  {option.correct
                    ? " ✅"
                    : ""}
                </li>
              ))}
            </ul>

            <button
              onClick={() =>
                handleEdit(question)
              }
            >
              Edit
            </button>

            <button
              onClick={() =>
                handleDelete(question.id)
              }
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default QuestionManagement;