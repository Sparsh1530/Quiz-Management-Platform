import React, { useEffect, useState } from "react";
import api from "../services/api";

const Leaderboard = () => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      // First try backend leaderboard
      const res = await api.get("/leaderboard");

      if (Array.isArray(res.data) && res.data.length > 0) {
        const formatted = formatLeaderboard(res.data);
        setLeaderboardData(formatted);
        setLoading(false);
        return;
      }
    } catch (error) {
      console.log("Backend leaderboard unavailable. Using local quiz attempts.");
    }

    // Fallback: use quiz attempts saved in localStorage
    buildLeaderboardFromLocalStorage();
    setLoading(false);
  };

  const buildLeaderboardFromLocalStorage = () => {
    try {
      const attempts = JSON.parse(
        localStorage.getItem("quizAttempts") || "[]"
      );

      const userStr = localStorage.getItem("user");
      const loggedInUser = userStr ? JSON.parse(userStr) : null;

      const currentUserName =
        loggedInUser?.name ||
        loggedInUser?.fullName ||
        "Sparsh Mehta";

      // Group attempts by student
      // At the moment localStorage contains only the current user's attempts,
      // so this creates the current user's leaderboard entry.
      const studentMap = {};

      if (attempts.length > 0) {
        const userAttempts = attempts.filter(
          (attempt) =>
            !attempt.studentName ||
            attempt.studentName.toLowerCase() ===
              currentUserName.toLowerCase()
        );

        const scores = userAttempts.map((attempt) =>
          Number(attempt.percentage || 0)
        );

        const average =
          scores.length > 0
            ? scores.reduce((sum, score) => sum + score, 0) /
              scores.length
            : 0;

        studentMap[currentUserName] = {
          studentName: currentUserName,
          quizzesTaken: scores.length,
          averageScore: average,
          isCurrentUser: true,
        };
      }

      // Demo fallback users
      // These remain only when there are no local attempts.
      if (Object.keys(studentMap).length === 0) {
        studentMap["Sparsh Mehta"] = {
          studentName: "Sparsh Mehta",
          quizzesTaken: 0,
          averageScore: 0,
          isCurrentUser: true,
        };
      }

      const list = Object.values(studentMap);

      // Sort highest average score first
      list.sort(
        (a, b) => Number(b.averageScore) - Number(a.averageScore)
      );

      const rankedList = list.map((item, index) => ({
        ...item,
        rank: index + 1,
        averageScore: `${Number(item.averageScore).toFixed(1)}%`,
      }));

      setLeaderboardData(rankedList);
    } catch (error) {
      console.error("Unable to build local leaderboard:", error);
      setLeaderboardData([]);
    }
  };

  const formatLeaderboard = (list) => {
    const userStr = localStorage.getItem("user");
    const loggedInUser = userStr ? JSON.parse(userStr) : null;

    const currentUserName =
      loggedInUser?.name ||
      loggedInUser?.fullName ||
      "Sparsh Mehta";

    // Sort backend results by average score
    const sortedList = [...list].sort((a, b) => {
      const scoreA = Number(
        String(
          a.averageScore ??
            a.average_score ??
            a.score ??
            0
        ).replace("%", "")
      );

      const scoreB = Number(
        String(
          b.averageScore ??
            b.average_score ??
            b.score ??
            0
        ).replace("%", "")
      );

      return scoreB - scoreA;
    });

    return sortedList.map((item, index) => {
      const name =
        item.studentName ||
        item.name ||
        item.fullName ||
        "Unknown Student";

      const average =
        item.averageScore ??
        item.average_score ??
        item.score ??
        0;

      const numericAverage = Number(
        String(average).replace("%", "")
      );

      return {
        rank: index + 1,
        studentName: name,
        quizzesTaken:
          item.quizzesTaken ??
          item.quizzes_taken ??
          item.totalQuizzes ??
          0,
        averageScore: `${numericAverage.toFixed(1)}%`,
        isCurrentUser:
          item.isCurrentUser === true ||
          name.toLowerCase() === currentUserName.toLowerCase(),
      };
    });
  };

  const getRankBadge = (rank) => {
    if (rank === 1) return "🥇 1st";
    if (rank === 2) return "🥈 2nd";
    if (rank === 3) return "🥉 3rd";

    return `#${rank}`;
  };

  if (loading) {
    return (
      <div
        style={{
          padding: "40px",
          textAlign: "center",
          fontFamily: "Segoe UI, sans-serif",
        }}
      >
        ⌛ Loading leaderboard rankings...
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "32px 24px",
        maxWidth: "900px",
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
            margin: "0 0 6px 0",
          }}
        >
          🏆 Student Leaderboard
        </h1>

        <p
          style={{
            color: "#64748b",
            margin: 0,
            fontSize: "15px",
          }}
        >
          Rankings based on completed subject assessments.
        </p>
      </div>

      {/* Empty State */}
      {leaderboardData.length === 0 ? (
        <div
          style={{
            backgroundColor: "#ffffff",
            padding: "40px",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            textAlign: "center",
            color: "#64748b",
          }}
        >
          No quiz attempts found yet.
        </div>
      ) : (
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid #e2e8f0",
            boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
            }}
          >
            <thead>
              <tr
                style={{
                  backgroundColor: "#4f46e5",
                  color: "#ffffff",
                }}
              >
                <th
                  style={{
                    padding: "16px 20px",
                    fontWeight: "600",
                    width: "120px",
                  }}
                >
                  Rank
                </th>

                <th
                  style={{
                    padding: "16px 20px",
                    fontWeight: "600",
                  }}
                >
                  Student Name
                </th>

                <th
                  style={{
                    padding: "16px 20px",
                    fontWeight: "600",
                    textAlign: "center",
                  }}
                >
                  Quizzes Taken
                </th>

                <th
                  style={{
                    padding: "16px 20px",
                    fontWeight: "600",
                    textAlign: "right",
                  }}
                >
                  Average Score
                </th>
              </tr>
            </thead>

            <tbody>
              {leaderboardData.map((row) => (
                <tr
                  key={`${row.rank}-${row.studentName}`}
                  style={{
                    borderBottom: "1px solid #f1f5f9",
                    backgroundColor: row.isCurrentUser
                      ? "#e0e7ff"
                      : "#ffffff",
                    fontWeight: row.isCurrentUser
                      ? "700"
                      : "500",
                  }}
                >
                  {/* Rank */}
                  <td
                    style={{
                      padding: "16px 20px",
                      fontSize: "15px",
                      color:
                        row.rank <= 3
                          ? "#4f46e5"
                          : "#64748b",
                    }}
                  >
                    {getRankBadge(row.rank)}
                  </td>

                  {/* Student */}
                  <td
                    style={{
                      padding: "16px 20px",
                      color: "#0f172a",
                    }}
                  >
                    {row.studentName}

                    {row.isCurrentUser && (
                      <span
                        style={{
                          fontSize: "12px",
                          color: "#4338ca",
                          marginLeft: "6px",
                        }}
                      >
                        (You)
                      </span>
                    )}
                  </td>

                  {/* Quizzes */}
                  <td
                    style={{
                      padding: "16px 20px",
                      textAlign: "center",
                      color: "#475569",
                    }}
                  >
                    {row.quizzesTaken}
                  </td>

                  {/* Score */}
                  <td
                    style={{
                      padding: "16px 20px",
                      textAlign: "right",
                      color: "#16a34a",
                      fontWeight: "700",
                      fontSize: "16px",
                    }}
                  >
                    {row.averageScore}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;