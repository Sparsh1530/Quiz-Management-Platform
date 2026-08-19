import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminResults() {
  const navigate = useNavigate();

  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [resultFilter, setResultFilter] = useState("ALL");

  useEffect(() => {
    fetchAttempts();
  }, []);

  const fetchAttempts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/attempts");

      setAttempts(response.data);
    } catch (err) {
      console.error("Error fetching admin results:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load quiz results."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) {
      return "N/A";
    }

    return new Date(date).toLocaleString();
  };

  const filteredAttempts = attempts.filter((attempt) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      attempt.studentName?.toLowerCase().includes(searchText) ||
      attempt.studentEmail?.toLowerCase().includes(searchText) ||
      attempt.quizTitle?.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "ALL" ||
      attempt.status === statusFilter;

    const matchesResult =
      resultFilter === "ALL" ||
      (resultFilter === "PASS" && attempt.passed === true) ||
      (resultFilter === "FAIL" && attempt.passed === false);

    return matchesSearch && matchesStatus && matchesResult;
  });

  if (loading) {
    return (
      <div style={styles.container}>
        <h1>Admin Results</h1>
        <p>Loading results...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1>Quiz Results</h1>
          <p style={styles.subtitle}>
            View and monitor student quiz attempts.
          </p>
        </div>

        <button
          style={styles.refreshButton}
          onClick={fetchAttempts}
        >
          Refresh
        </button>
      </div>

      {error && (
        <div style={styles.error}>
          {error}
        </div>
      )}

      {/* Filters */}
      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Search student or quiz..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={styles.select}
        >
          <option value="ALL">All Status</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="COMPLETED">Completed</option>
        </select>

        <select
          value={resultFilter}
          onChange={(e) => setResultFilter(e.target.value)}
          style={styles.select}
        >
          <option value="ALL">All Results</option>
          <option value="PASS">Passed</option>
          <option value="FAIL">Failed</option>
        </select>
      </div>

      {/* Summary */}
      <div style={styles.summary}>
        <div style={styles.summaryCard}>
          <span>Total Attempts</span>
          <strong>{attempts.length}</strong>
        </div>

        <div style={styles.summaryCard}>
          <span>Passed</span>
          <strong>
            {
              attempts.filter(
                (attempt) => attempt.passed === true
              ).length
            }
          </strong>
        </div>

        <div style={styles.summaryCard}>
          <span>Failed</span>
          <strong>
            {
              attempts.filter(
                (attempt) => attempt.passed === false
              ).length
            }
          </strong>
        </div>

        <div style={styles.summaryCard}>
          <span>Showing</span>
          <strong>{filteredAttempts.length}</strong>
        </div>
      </div>

      {/* Results Table */}
      <div style={styles.tableWrapper}>
        {filteredAttempts.length === 0 ? (
          <div style={styles.empty}>
            <h3>No results found</h3>
            <p>
              There are no quiz attempts matching your filters.
            </p>
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Student</th>
                <th style={styles.th}>Quiz</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Score</th>
                <th style={styles.th}>Percentage</th>
                <th style={styles.th}>Result</th>
                <th style={styles.th}>Submitted</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAttempts.map((attempt) => (
                <tr key={attempt.attemptId}>
                  <td style={styles.td}>
                    <strong>
                      {attempt.studentName || "Unknown"}
                    </strong>

                    <br />

                    <small style={styles.email}>
                      {attempt.studentEmail || "N/A"}
                    </small>
                  </td>

                  <td style={styles.td}>
                    {attempt.quizTitle || "Unknown Quiz"}
                  </td>

                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.status,
                        ...getStatusStyle(attempt.status),
                      }}
                    >
                      {attempt.status || "N/A"}
                    </span>
                  </td>

                  <td style={styles.td}>
                    {attempt.score ?? 0}
                  </td>

                  <td style={styles.td}>
                    {attempt.percentage != null
                      ? `${Number(
                          attempt.percentage
                        ).toFixed(2)}%`
                      : "N/A"}
                  </td>

                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.result,
                        ...(attempt.passed
                          ? styles.pass
                          : styles.fail),
                      }}
                    >
                      {attempt.passed ? "PASS" : "FAIL"}
                    </span>
                  </td>

                  <td style={styles.td}>
                    {formatDate(attempt.submittedAt)}
                  </td>

                  <td style={styles.td}>
                    <button
                      style={styles.viewButton}
                      onClick={() =>
                        navigate(
                          `/admin/results/${attempt.attemptId}`
                        )
                      }
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const getStatusStyle = (status) => {
  switch (status) {
    case "SUBMITTED":
    case "COMPLETED":
      return styles.statusCompleted;

    case "IN_PROGRESS":
      return styles.statusProgress;

    default:
      return styles.statusDefault;
  }
};

const styles = {
  container: {
    padding: "30px",
    maxWidth: "1400px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },

  subtitle: {
    color: "#666",
    marginTop: "5px",
  },

  refreshButton: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    background: "#333",
    color: "#fff",
  },

  error: {
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "6px",
    background: "#ffe5e5",
    color: "#b00020",
  },

  filters: {
    display: "flex",
    gap: "12px",
    marginBottom: "25px",
    flexWrap: "wrap",
  },

  input: {
    padding: "10px 12px",
    minWidth: "280px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },

  select: {
    padding: "10px 12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    background: "#fff",
  },

  summary: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
    marginBottom: "25px",
  },

  summaryCard: {
    padding: "20px",
    borderRadius: "8px",
    background: "#f5f5f5",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  tableWrapper: {
    overflowX: "auto",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "1000px",
  },

  th: {
    textAlign: "left",
    padding: "14px",
    background: "#f5f5f5",
    borderBottom: "1px solid #ddd",
  },

  td: {
    padding: "14px",
    borderBottom: "1px solid #eee",
  },

  email: {
    color: "#777",
  },

  status: {
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "5px",
    fontSize: "12px",
    fontWeight: "600",
  },

  statusCompleted: {
    background: "#e6f7e6",
    color: "#187a18",
  },

  statusProgress: {
    background: "#fff4d6",
    color: "#8a6200",
  },

  statusDefault: {
    background: "#eee",
    color: "#555",
  },

  result: {
    fontWeight: "700",
  },

  pass: {
    color: "green",
  },

  fail: {
    color: "red",
  },

  viewButton: {
    padding: "7px 13px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    background: "#333",
    color: "#fff",
  },

  empty: {
    padding: "50px",
    textAlign: "center",
  },
};

export default AdminResults;