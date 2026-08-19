import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const AttemptHistory = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    let localHistory = [];

    const saved = localStorage.getItem("quizAttempts");

    if (saved) {
      try {
        localHistory = JSON.parse(saved);
      } catch (error) {
        console.error("Invalid quiz history:", error);
      }
    }

    try {
      const res = await api.get("/student/history");

      if (res.data && Array.isArray(res.data) && res.data.length > 0) {
        localHistory = res.data;
      }
    } catch (error) {
      console.log("Using local history records");
    }

    setHistory(localHistory);
  };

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
      <div style={{ marginBottom: "28px" }}>
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#0f172a",
            margin: "0 0 8px 0",
          }}
        >
          📜 Quiz Attempt History
        </h1>

        <p
          style={{
            color: "#64748b",
            margin: 0,
            fontSize: "15px",
          }}
        >
          Review your past assessment performance and diagnostic records.
        </p>
      </div>

      {/* History */}
      {history.length > 0 ? (
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            overflow: "hidden",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                minWidth: "850px",
              }}
            >
              <thead>
                <tr
                  style={{
                    backgroundColor: "#4f46e5",
                    color: "#ffffff",
                    textAlign: "left",
                  }}
                >
                  <th style={thStyle}>Assessment</th>
                  <th style={thStyle}>Subject</th>
                  <th style={thStyle}>Date</th>
                  <th style={thStyle}>Score</th>
                  <th style={thStyle}>Percentage</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Action</th>
                </tr>
              </thead>

              <tbody>
                {history.map((item, index) => {
                  const passed =
                    item.passed === true || Number(item.percentage) >= 60;

                  return (
                    <tr
                      key={item.attemptId || index}
                      style={{
                        borderBottom: "1px solid #f1f5f9",
                      }}
                    >
                      <td
                        style={{
                          padding: "16px 20px",
                          fontWeight: "600",
                          color: "#0f172a",
                        }}
                      >
                        {item.quizTitle || `Quiz ${item.quizId}`}
                      </td>

                      <td
                        style={{
                          padding: "16px 20px",
                          color: "#475569",
                        }}
                      >
                        {item.categoryName || "General"}
                      </td>

                      <td
                        style={{
                          padding: "16px 20px",
                          color: "#64748b",
                        }}
                      >
                        {item.date || "Today"}
                      </td>

                      <td
                        style={{
                          padding: "16px 20px",
                          fontWeight: "700",
                          color: "#0f172a",
                        }}
                      >
                        {item.score} / {item.totalQuestions || 20}
                      </td>

                      <td
                        style={{
                          padding: "16px 20px",
                          fontWeight: "700",
                          color: passed ? "#16a34a" : "#dc2626",
                        }}
                      >
                        {item.percentage}%
                      </td>

                      <td style={{ padding: "16px 20px" }}>
                        <span
                          style={{
                            padding: "4px 10px",
                            borderRadius: "12px",
                            fontSize: "12px",
                            fontWeight: "bold",
                            backgroundColor: passed
                              ? "#dcfce7"
                              : "#fee2e2",
                            color: passed ? "#166534" : "#991b1b",
                          }}
                        >
                          {passed ? "PASSED" : "FAILED"}
                        </span>
                      </td>

                      <td style={{ padding: "16px 20px" }}>
                        <Link
                          to={`/student/attempts/${item.attemptId}/review`}
                          style={{
                            display: "inline-block",
                            padding: "7px 12px",
                            backgroundColor: "#e0e7ff",
                            color: "#3730a3",
                            borderRadius: "6px",
                            textDecoration: "none",
                            fontSize: "12px",
                            fontWeight: "700",
                          }}
                        >
                          Review
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div
          style={{
            padding: "40px 32px",
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "40px", marginBottom: "12px" }}>
            📭
          </div>

          <p
            style={{
              color: "#64748b",
              margin: "0 0 16px 0",
            }}
          >
            No past quiz attempts found.
          </p>

          <Link
            to="/student/quizzes"
            style={{
              color: "#4f46e5",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            Start a quiz from Subject Assessments →
          </Link>
        </div>
      )}

      {/* Back buttons */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginTop: "24px",
        }}
      >
        <Link
          to="/student/dashboard"
          style={{
            padding: "10px 18px",
            backgroundColor: "#f1f5f9",
            color: "#334155",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          ← Dashboard
        </Link>

        <Link
          to="/student/quizzes"
          style={{
            padding: "10px 18px",
            backgroundColor: "#4f46e5",
            color: "#ffffff",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          📚 Browse Quizzes
        </Link>
      </div>
    </div>
  );
};

const thStyle = {
  padding: "14px 20px",
  fontSize: "13px",
  fontWeight: "700",
};

export default AttemptHistory;