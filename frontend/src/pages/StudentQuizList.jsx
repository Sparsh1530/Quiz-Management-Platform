import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const StudentQuizList = () => {
  const initialQuizzes = [
    {
      id: 1,
      title: "Java Core & OOPs Assessment",
      description:
        "Test your skills in Class Design, Inheritance, Polymorphism, and Collections.",
      categoryName: "Java",
      difficulty: "MEDIUM",
      duration: 20,
      passingScore: 70,
    },
    {
      id: 2,
      title: "DBMS & SQL Mastery",
      description:
        "Deep dive into SQL Queries, Joins, Indexing, ACID properties, and Normalization.",
      categoryName: "DBMS",
      difficulty: "MEDIUM",
      duration: 20,
      passingScore: 70,
    },
    {
      id: 3,
      title: "Computer Networks Protocols",
      description:
        "Evaluate knowledge in OSI Layers, IP Addressing, TCP/UDP, and Routing.",
      categoryName: "CN",
      difficulty: "EASY",
      duration: 15,
      passingScore: 60,
    },
    {
      id: 4,
      title: "DSA - Trees & Graphs",
      description:
        "Challenges covering Binary Search Trees, Traversals, BFS/DFS, and Graph Theory.",
      categoryName: "DSA",
      difficulty: "HARD",
      duration: 25,
      passingScore: 75,
    },
  ];

  const categories = [
    {
      id: 1,
      name: "Java",
      description: "OOPs & Core Java Concepts",
    },
    {
      id: 2,
      name: "DBMS",
      description: "Database Management Systems & SQL",
    },
    {
      id: 3,
      name: "CN",
      description: "Computer Networks & Protocols",
    },
    {
      id: 4,
      name: "DSA",
      description: "Data Structures & Algorithms",
    },
  ];

  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("ALL");

  useEffect(() => {
    // Try API fetch; fallback to initialQuizzes if empty or error
    api
      .get("/quizzes")
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setQuizzes(res.data);
        }
      })
      .catch((err) => console.log("Using static quiz list:", err));
  }, []);

  // Convert categoryId/category object/categoryName into a common category name
  const getCategoryName = (quiz) => {
    if (quiz.categoryName) return quiz.categoryName;

    if (quiz.category?.name) return quiz.category.name;

    if (quiz.categoryId === 1) return "Java";
    if (quiz.categoryId === 2) return "DBMS";
    if (quiz.categoryId === 3) return "CN";
    if (quiz.categoryId === 4) return "DSA";

    return "DSA";
  };

  // Filter quizzes
  const filteredQuizzes = quizzes.filter((quiz) => {
    const categoryName = getCategoryName(quiz);

    const matchesSubject =
      selectedSubject === "ALL" ||
      categoryName.toLowerCase() === selectedSubject.toLowerCase();

    const matchesSearch =
      !searchTerm ||
      quiz.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quiz.description?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSubject && matchesSearch;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "32px 24px 60px",
        maxWidth: "1200px",
        margin: "0 auto",
        fontFamily: "Segoe UI, sans-serif",
        boxSizing: "border-box",
      }}
    >
      {/* ================= PAGE HEADER ================= */}
      <div
        style={{
          marginBottom: "28px",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#f8fafc",
            margin: "0 0 8px 0",
          }}
        >
          📚 Subject Assessments
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "16px",
            margin: 0,
          }}
        >
          Select an assessment to begin practicing core engineering topics.
        </p>
      </div>

      {/* ================= FILTER BAR ================= */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "36px",
          background:
            "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,27,75,0.92))",
          padding: "16px",
          borderRadius: "14px",
          border: "1px solid rgba(148,163,184,0.18)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
          boxSizing: "border-box",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search quizzes by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            padding: "12px 16px",
            borderRadius: "9px",
            border: "1px solid #475569",
            fontSize: "15px",
            backgroundColor: "#0f172a",
            color: "#f8fafc",
            outline: "none",
            boxSizing: "border-box",
          }}
        />

        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          style={{
            padding: "12px 16px",
            borderRadius: "9px",
            border: "1px solid #475569",
            fontSize: "15px",
            backgroundColor: "#0f172a",
            color: "#f8fafc",
            cursor: "pointer",
            minWidth: "150px",
            outline: "none",
          }}
        >
          <option value="ALL">All Subjects</option>

          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* ================= RESULTS HEADER ================= */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "18px",
          padding: "0 2px",
        }}
      >
        <div>
          <h2
            style={{
              color: "#f8fafc",
              fontSize: "20px",
              margin: 0,
              fontWeight: "700",
            }}
          >
            Available Assessments
          </h2>

          <p
            style={{
              color: "#64748b",
              fontSize: "13px",
              margin: "5px 0 0",
            }}
          >
            Choose a subject and test your knowledge.
          </p>
        </div>

        <span
          style={{
            color: "#a78bfa",
            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          {filteredQuizzes.length} Assessment
          {filteredQuizzes.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ================= QUIZ GRID ================= */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "24px",
          width: "100%",
        }}
      >
        {filteredQuizzes.map((quiz) => {
          const categoryName = getCategoryName(quiz);

          const category = categories.find(
            (cat) => cat.name.toLowerCase() === categoryName.toLowerCase()
          );

          return (
            <div
              key={quiz.id}
              style={{
                background:
                  "linear-gradient(145deg, rgba(17,24,39,0.98), rgba(15,23,42,0.98))",
                borderRadius: "16px",
                padding: "24px",
                border: "1px solid rgba(100,116,139,0.25)",
                boxShadow:
                  "0 12px 30px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.03)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "270px",
                boxSizing: "border-box",
                transition:
                  "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
              }}
            >
              {/* ================= CARD TOP ================= */}
              <div>
                {/* Subject + Difficulty */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "14px",
                  }}
                >
                  <span
                    style={{
                      backgroundColor: "rgba(99,102,241,0.16)",
                      color: "#a78bfa",
                      padding: "5px 12px",
                      borderRadius: "20px",
                      fontWeight: "700",
                      fontSize: "12px",
                      border: "1px solid rgba(139,92,246,0.25)",
                    }}
                  >
                    {categoryName}
                  </span>

                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "700",
                      textTransform: "uppercase",
                      padding: "4px 9px",
                      borderRadius: "5px",
                      backgroundColor:
                        quiz.difficulty === "EASY"
                          ? "#dcfce7"
                          : quiz.difficulty === "HARD"
                          ? "#fee2e2"
                          : "#fef3c7",
                      color:
                        quiz.difficulty === "EASY"
                          ? "#166534"
                          : quiz.difficulty === "HARD"
                          ? "#991b1b"
                          : "#92400e",
                    }}
                  >
                    {quiz.difficulty || "MEDIUM"}
                  </span>
                </div>

                {/* Quiz Title */}
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "700",
                    color: "#f8fafc",
                    margin: "0 0 10px 0",
                    lineHeight: "1.35",
                  }}
                >
                  {quiz.title}
                </h3>

                {/* Category Description */}
                <p
                  style={{
                    color: "#94a3b8",
                    fontSize: "13px",
                    margin: "0 0 5px",
                    fontWeight: "500",
                  }}
                >
                  {category?.description || "Assessment"}
                </p>

                {/* Quiz Description */}
                <p
                  style={{
                    color: "#94a3b8",
                    fontSize: "14px",
                    lineHeight: "1.55",
                    margin: "8px 0 20px",
                  }}
                >
                  {quiz.description}
                </p>
              </div>

              {/* ================= CARD BOTTOM ================= */}
              <div>
                {/* Quiz Information */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "11px 12px",
                    backgroundColor: "rgba(30,41,59,0.7)",
                    borderRadius: "9px",
                    fontSize: "13px",
                    color: "#cbd5e1",
                    marginBottom: "15px",
                    fontWeight: "600",
                    border: "1px solid rgba(71,85,105,0.25)",
                  }}
                >
                  <span>⏱️ {quiz.duration || 20} Mins</span>

                  <span>
                    🎯 Pass: {quiz.passingScore || 70}%
                  </span>
                </div>

                {/* Start Quiz Button */}
                <Link
                  to={`/student/quiz-details/${quiz.id}`}
                  style={{
                    display: "block",
                    textAlign: "center",
                    background:
                      "linear-gradient(135deg, #7c3aed, #6366f1)",
                    color: "#ffffff",
                    WebkitTextFillColor: "#ffffff",
                    opacity: 1,
                    padding: "13px 14px",
                    borderRadius: "9px",
                    textDecoration: "none",
                    fontWeight: "700",
                    fontSize: "14px",
                    boxShadow: "0 8px 20px rgba(99,102,241,0.25)",
                    textShadow: "0 1px 2px rgba(0,0,0,0.25)",
                    boxSizing: "border-box",
                  }}
                >
                  View Details & Start Quiz →
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= NO RESULTS ================= */}
      {filteredQuizzes.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            backgroundColor: "rgba(15,23,42,0.8)",
            borderRadius: "16px",
            border: "1px solid rgba(100,116,139,0.2)",
          }}
        >
          <div
            style={{
              fontSize: "42px",
              marginBottom: "12px",
            }}
          >
            🔍
          </div>

          <h3
            style={{
              color: "#f8fafc",
              margin: "0 0 8px",
            }}
          >
            No assessments found
          </h3>

          <p
            style={{
              color: "#94a3b8",
              margin: 0,
            }}
          >
            Try another search term or select a different subject.
          </p>
        </div>
      )}
    </div>
  );
};

export default StudentQuizList;