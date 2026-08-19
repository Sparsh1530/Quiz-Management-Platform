import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const StudentHistory = () => {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    let history = [];

    // Load local history first
    try {
      const saved = localStorage.getItem("quizAttempts");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          history = parsed;
        }
      }
    } catch (error) {
      console.error("Error reading local quiz history:", error);
    }

    // Try backend history
    try {
      const response = await api.get("/student/history");

      if (response.data && Array.isArray(response.data)) {
        history = response.data;
      }
    } catch (error) {
      console.log("Backend history unavailable. Using local history.");
    }

    // Sort newest attempt first
    history.sort((a, b) => {
      const dateA = new Date(a.timestamp || a.date || 0);
      const dateB = new Date(b.timestamp || b.date || 0);

      return dateB - dateA;
    });

    setAttempts(history);
    setLoading(false);
  };

  const clearHistory = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to clear your quiz attempt history?"
    );

    if (!confirmDelete) return;

    localStorage.removeItem("quizAttempts");
    localStorage.removeItem("latestAttempt");

    setAttempts([]);
  };

  const getCategory = (attempt) => {
    if (attempt.categoryName) {
      return attempt.categoryName;
    }

    if (attempt.quizTitle?.toLowerCase().includes("java")) {
      return "Java";
    }

    if (attempt.quizTitle?.toLowerCase().includes("dbms")) {
      return "DBMS";
    }

    if (
      attempt.quizTitle?.toLowerCase().includes("network") ||
      attempt.quizTitle?.toLowerCase().includes("cn")
    ) {
      return "CN";
    }

    if (attempt.quizTitle?.toLowerCase().includes("dsa")) {
      return "DSA";
    }

    return "General";
  };

  const getPercentage = (attempt) => {
    if (typeof attempt.percentage === "number") {
      return attempt.percentage;
    }

    if (
      typeof attempt.score === "number" &&
      typeof attempt.totalQuestions === "number" &&
      attempt.totalQuestions > 0
    ) {
      return Math.round(
        (attempt.score / attempt.totalQuestions) * 100
      );
    }

    return 0;
  };

  const getStatus = (attempt) => {
    const percentage = getPercentage(attempt);

    return attempt.passed || percentage >= 60 ? "PASSED" : "FAILED";
  };

  const getStatusStyle = (status) => {
    if (status === "PASSED") {
      return {
        backgroundColor: "#dcfce7",
        color: "#166534",
      };
    }

    return {
      backgroundColor: "#fee2e2",
      color: "#991b1b",
    };
  };

  if (loading) {
    return (
      <div
        style={{
          padding: "50px",
          textAlign: "center",
          fontFamily: "Segoe UI, sans-serif",
          color: "#475569",
        }}
      >
        ⌛ Loading attempt history...
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "32px 24px",
        maxWidth: "1100px",
        margin: "0 auto",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "28px",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "28px",
              fontWeight: "700",
              color: "#0f172a",
              margin: "0 0 6px 0",
            }}
          >
            📜 Attempt History
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "15px",
              margin: 0,
            }}
          >
            Review your previous quiz attempts and performance.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <Link
            to="/student/dashboard"
            style={{
              backgroundColor: "#4f46e5",
              color: "#ffffff",
              padding: "10px 18px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "14px",
            }}
          >
            ← Dashboard
          </Link>

          {attempts.length > 0 && (
            <button
              onClick={clearHistory}
              style={{
                backgroundColor: "#fee2e2",
                color: "#991b1b",
                border: "1px solid #fecaca",
                padding: "10px 18px",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              🗑️ Clear History
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {attempts.length === 0 ? (
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "50px 30px",
            textAlign: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
          }}
        >
          <div style={{ fontSize: "50px", marginBottom: "15px" }}>
            📚
          </div>

          <h2
            style={{
              margin: "0 0 8px",
              color: "#0f172a",
              fontSize: "22px",
            }}
          >
            No Attempts Yet
          </h2>

          <p
            style={{
              color: "#64748b",
              fontSize: "14px",
              marginBottom: "24px",
            }}
          >
            Complete your first quiz to see your performance history here.
          </p>

          <Link
            to="/student/quizzes"
            style={{
              display: "inline-block",
              backgroundColor: "#4f46e5",
              color: "#ffffff",
              padding: "12px 22px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            📚 Browse Quizzes
          </Link>
        </div>
      ) : (
        <>
          {/* Summary */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <div style={summaryCard}>
              <span style={summaryLabel}>TOTAL ATTEMPTS</span>
              <strong style={summaryValue}>{attempts.length}</strong>
            </div>

            <div style={summaryCard}>
              <span style={summaryLabel}>PASSED</span>
              <strong
                style={{
                  ...summaryValue,
                  color: "#16a34a",
                }}
              >
                {
                  attempts.filter(
                    (attempt) => getStatus(attempt) === "PASSED"
                  ).length
                }
              </strong>
            </div>

            <div style={summaryCard}>
              <span style={summaryLabel}>FAILED</span>
              <strong
                style={{
                  ...summaryValue,
                  color: "#dc2626",
                }}
              >
                {
                  attempts.filter(
                    (attempt) => getStatus(attempt) === "FAILED"
                  ).length
                }
              </strong>
            </div>

            <div style={summaryCard}>
              <span style={summaryLabel}>BEST SCORE</span>
              <strong
                style={{
                  ...summaryValue,
                  color: "#4f46e5",
                }}
              >
                {Math.max(
                  ...attempts.map((attempt) =>
                    getPercentage(attempt)
                  )
                )}
                %
              </strong>
            </div>
          </div>

          {/* Attempt Cards */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {attempts.map((attempt, index) => {
              const percentage = getPercentage(attempt);
              const status = getStatus(attempt);
              const category = getCategory(attempt);

              return (
                <div
                  key={
                    attempt.attemptId ||
                    attempt.id ||
                    `${attempt.quizId}-${index}`
                  }
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "14px",
                    padding: "22px",
                    boxShadow: "0 3px 10px rgba(0,0,0,0.04)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "20px",
                      flexWrap: "wrap",
                    }}
                  >
                    {/* Quiz Info */}
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          marginBottom: "8px",
                          flexWrap: "wrap",
                        }}
                      >
                        <span
                          style={{
                            backgroundColor: "#e0e7ff",
                            color: "#3730a3",
                            padding: "4px 10px",
                            borderRadius: "12px",
                            fontSize: "12px",
                            fontWeight: "700",
                          }}
                        >
                          {category}
                        </span>

                        <span
                          style={{
                            ...getStatusStyle(status),
                            padding: "4px 10px",
                            borderRadius: "12px",
                            fontSize: "12px",
                            fontWeight: "700",
                          }}
                        >
                          {status}
                        </span>
                      </div>

                      <h3
                        style={{
                          margin: "0 0 6px",
                          color: "#0f172a",
                          fontSize: "18px",
                        }}
                      >
                        {attempt.quizTitle || "Subject Assessment"}
                      </h3>

                      <p
                        style={{
                          margin: 0,
                          color: "#94a3b8",
                          fontSize: "13px",
                        }}
                      >
                        📅{" "}
                        {attempt.date ||
                          (attempt.timestamp
                            ? new Date(
                                attempt.timestamp
                              ).toLocaleDateString()
                            : "Date unavailable")}
                      </p>
                    </div>

                    {/* Score */}
                    <div
                      style={{
                        textAlign: "right",
                        minWidth: "120px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "28px",
                          fontWeight: "700",
                          color:
                            percentage >= 60
                              ? "#16a34a"
                              : "#dc2626",
                        }}
                      >
                        {percentage}%
                      </div>

                      <div
                        style={{
                          fontSize: "13px",
                          color: "#64748b",
                          marginTop: "2px",
                        }}
                      >
                        {attempt.score ?? 0} /{" "}
                        {attempt.totalQuestions ?? 0} correct
                      </div>
                    </div>
                  </div>

                  {/* Progress */}
                  <div
                    style={{
                      marginTop: "18px",
                      height: "8px",
                      backgroundColor: "#e2e8f0",
                      borderRadius: "5px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.min(
                          Math.max(percentage, 0),
                          100
                        )}%`,
                        height: "100%",
                        backgroundColor:
                          percentage >= 60
                            ? "#16a34a"
                            : "#dc2626",
                        borderRadius: "5px",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

const summaryCard = {
  backgroundColor: "#ffffff",
  padding: "18px",
  borderRadius: "12px",
  border: "1px solid #e2e8f0",
  boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
};

const summaryLabel = {
  display: "block",
  fontSize: "11px",
  fontWeight: "700",
  color: "#64748b",
  marginBottom: "5px",
};

const summaryValue = {
  fontSize: "25px",
  color: "#0f172a",
};

export default StudentHistory;