import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const QuizDetails = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fallback map so the student can start any quiz immediately
  const mockQuizMap = {
    "1": {
      id: 1,
      title: "Java Core & OOPs Assessment",
      description: "Test your skills in Class Design, Inheritance, Polymorphism, and Collections.",
      categoryName: "Java",
      difficulty: "MEDIUM",
      duration: 20,
      passingScore: 70,
      maxAttempts: 3,
      totalQuestions: 2,
      instructions: [
        "Ensure you have a stable internet connection.",
        "The timer starts immediately upon clicking 'Start Quiz Now'.",
        "Each correct answer earns 1 mark.",
        "You can review your detailed diagnostic explanations after submission."
      ]
    },
    "2": {
      id: 2,
      title: "DBMS & SQL Mastery",
      description: "Deep dive into SQL Queries, Joins, Indexing, ACID properties, and Normalization.",
      categoryName: "DBMS",
      difficulty: "MEDIUM",
      duration: 20,
      passingScore: 70,
      maxAttempts: 3,
      totalQuestions: 2,
      instructions: [
        "Questions cover SQL syntax and relational algebra concepts.",
        "Navigate back and forth using question palette.",
        "Auto-submits when time expires."
      ]
    },
    "3": {
      id: 3,
      title: "Computer Networks Protocols",
      description: "Evaluate knowledge in OSI Layers, IP Addressing, TCP/UDP, and Routing.",
      categoryName: "CN",
      difficulty: "EASY",
      duration: 15,
      passingScore: 60,
      maxAttempts: 3,
      totalQuestions: 1,
      instructions: [
        "Single-choice conceptual questions.",
        "Read each option carefully before locking in."
      ]
    },
    "4": {
      id: 4,
      title: "DSA - Trees & Graphs",
      description: "Challenges covering Binary Search Trees, Traversals, BFS/DFS, and Graph Theory.",
      categoryName: "DSA",
      difficulty: "HARD",
      duration: 25,
      passingScore: 75,
      maxAttempts: 3,
      totalQuestions: 2,
      instructions: [
        "Focus on worst-case time and space complexities.",
        "Analytical problem solving scenarios included."
      ]
    }
  };

  useEffect(() => {
    fetchQuizDetails();
  }, [quizId]);

  const fetchQuizDetails = async () => {
    try {
      const res = await api.get(`/quizzes/${quizId}`);
      if (res.data) {
        setQuiz(res.data);
      } else {
        setQuiz(mockQuizMap[quizId] || mockQuizMap["1"]);
      }
    } catch (err) {
      console.warn("Backend quiz fetch failed, using static metadata fallback", err);
      setQuiz(mockQuizMap[quizId] || mockQuizMap["1"]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center", fontSize: "18px" }}>⌛ Loading assessment rules...</div>;
  }

  return (
    <div style={{ padding: "40px 24px", maxWidth: "800px", margin: "0 auto", fontFamily: "Segoe UI, sans-serif" }}>
      <Link to="/student/quizzes" style={{ color: "#4f46e5", textDecoration: "none", fontWeight: "600", display: "inline-block", marginBottom: "20px" }}>
        ← Back to Assessments
      </Link>

      <div style={{ backgroundColor: "#ffffff", borderRadius: "16px", padding: "32px", border: "1px solid #e2e8f0", boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <span style={{ backgroundColor: "#e0e7ff", color: "#3730a3", padding: "4px 12px", borderRadius: "16px", fontWeight: "700", fontSize: "13px" }}>
            {quiz.categoryName || quiz.category?.name || "Core Subject"}
          </span>
          <span style={{ backgroundColor: "#fef3c7", color: "#92400e", padding: "4px 12px", borderRadius: "16px", fontWeight: "700", fontSize: "13px" }}>
            {quiz.difficulty || "MEDIUM"}
          </span>
        </div>

        <h1 style={{ fontSize: "26px", fontWeight: "700", color: "#0f172a", margin: "0 0 12px 0" }}>
          {quiz.title}
        </h1>
        <p style={{ color: "#64748b", fontSize: "15px", lineHeight: "1.6", margin: "0 0 24px 0" }}>
          {quiz.description}
        </p>

        {/* Metadata Badges */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", padding: "16px", backgroundColor: "#f8fafc", borderRadius: "10px", marginBottom: "28px", textAlign: "center" }}>
          <div>
            <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "bold" }}>DURATION</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginTop: "4px" }}>⏱️ {quiz.duration || 20} mins</div>
          </div>
          <div>
            <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "bold" }}>PASSING SCORE</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#166534", marginTop: "4px" }}>🎯 {quiz.passingScore || 70}%</div>
          </div>
          <div>
            <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "bold" }}>MAX ATTEMPTS</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#3730a3", marginTop: "4px" }}>🔄 {quiz.maxAttempts || 3}</div>
          </div>
        </div>

        {/* Instructions */}
        <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", marginBottom: "12px" }}>
          📋 Assessment Instructions:
        </h3>
        <ul style={{ paddingLeft: "20px", color: "#475569", lineHeight: "1.8", fontSize: "14px", marginBottom: "32px" }}>
          {quiz.instructions ? quiz.instructions.map((inst, i) => <li key={i}>{inst}</li>) : (
            <>
              <li>Keep track of the countdown timer at the top right during the test.</li>
              <li>You can navigate between questions before final submission.</li>
              <li>Detailed performance metrics and concept breakdown will generate after completion.</li>
            </>
          )}
        </ul>

        <button
          onClick={() => navigate(`/student/quizzes/${quiz.id}`)}
          style={{
            width: "100%",
            backgroundColor: "#4f46e5",
            color: "#ffffff",
            padding: "14px",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: "700",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 4px 6px -1px rgba(79, 70, 229, 0.3)"
          }}
        >
          🚀 Start Quiz Now
        </button>
      </div>
    </div>
  );
};

export default QuizDetails;