import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function AdminResultDetails() {
  const { attemptId } = useParams();
  const navigate = useNavigate();

  const [attempt, setAttempt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAttempt();
  }, [attemptId]);

  const fetchAttempt = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/admin/attempts/${attemptId}`
      );

      setAttempt(response.data);
    } catch (err) {
      console.error("Error fetching attempt:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load attempt details."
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

  if (loading) {
    return (
      <div style={styles.container}>
        <p>Loading attempt details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>
          {error}
        </div>

        <button
          style={styles.backButton}
          onClick={() => navigate("/admin/results")}
        >
          Back to Results
        </button>
      </div>
    );
  }

  if (!attempt) {
    return (
      <div style={styles.container}>
        <h2>Attempt Not Found</h2>

        <Link to="/admin/results">
          Back to Results
        </Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1>Attempt Details</h1>

          <p style={styles.subtitle}>
            Detailed information about this quiz attempt.
          </p>
        </div>

        <button
          style={styles.backButton}
          onClick={() => navigate("/admin/results")}
        >
          ← Back to Results
        </button>
      </div>

      {/* Result Banner */}
      <div
        style={{
          ...styles.resultBanner,
          ...(attempt.passed
            ? styles.passedBanner
            : styles.failedBanner),
        }}
      >
        <div>
          <h2>
            {attempt.passed
              ? "Quiz Passed 🎉"
              : "Quiz Failed"}
          </h2>

          <p>
            Attempt #{attempt.attemptId}
          </p>
        </div>

        <div style={styles.percentage}>
          {attempt.percentage != null
            ? `${Number(attempt.percentage).toFixed(2)}%`
            : "N/A"}
        </div>
      </div>

      {/* Student Information */}
      <div style={styles.card}>
        <h2>Student Information</h2>

        <div style={styles.grid}>
          <InfoItem
            label="Student ID"
            value={attempt.studentId}
          />

          <InfoItem
            label="Student Name"
            value={attempt.studentName}
          />

          <InfoItem
            label="Email"
            value={attempt.studentEmail}
          />
        </div>
      </div>

      {/* Quiz Information */}
      <div style={styles.card}>
        <h2>Quiz Information</h2>

        <div style={styles.grid}>
          <InfoItem
            label="Quiz ID"
            value={attempt.quizId}
          />

          <InfoItem
            label="Quiz Title"
            value={attempt.quizTitle}
          />

          <InfoItem
            label="Attempt Status"
            value={attempt.status}
          />
        </div>
      </div>

      {/* Result Information */}
      <div style={styles.card}>
        <h2>Result Information</h2>

        <div style={styles.statsGrid}>

          <StatCard
            label="Score"
            value={attempt.score ?? 0}
          />

          <StatCard
            label="Percentage"
            value={
              attempt.percentage != null
                ? `${Number(
                    attempt.percentage
                  ).toFixed(2)}%`
                : "N/A"
            }
          />

          <StatCard
            label="Result"
            value={
              attempt.passed
                ? "PASS"
                : "FAIL"
            }
          />

          <StatCard
            label="Status"
            value={attempt.status || "N/A"}
          />

        </div>
      </div>

      {/* Timing */}
      <div style={styles.card}>
        <h2>Attempt Timing</h2>

        <div style={styles.grid}>
          <InfoItem
            label="Started At"
            value={formatDate(attempt.startedAt)}
          />

          <InfoItem
            label="Submitted At"
            value={formatDate(attempt.submittedAt)}
          />
        </div>
      </div>

      {/* Bottom Actions */}
      <div style={styles.actions}>
        <button
          style={styles.backButton}
          onClick={() => navigate("/admin/results")}
        >
          ← Back to Results
        </button>
      </div>

    </div>
  );
}


/* Reusable information component */

function InfoItem({ label, value }) {
  return (
    <div style={styles.infoItem}>
      <span style={styles.label}>
        {label}
      </span>

      <strong style={styles.value}>
        {value ?? "N/A"}
      </strong>
    </div>
  );
}


/* Reusable statistics component */

function StatCard({ label, value }) {
  return (
    <div style={styles.statCard}>
      <span style={styles.label}>
        {label}
      </span>

      <strong style={styles.statValue}>
        {value}
      </strong>
    </div>
  );
}


const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "30px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    marginBottom: "25px",
  },

  subtitle: {
    color: "#666",
    marginTop: "5px",
  },

  backButton: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "6px",
    background: "#333",
    color: "#fff",
    cursor: "pointer",
  },

  error: {
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "6px",
    background: "#ffe5e5",
    color: "#b00020",
  },

  resultBanner: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "25px",
    borderRadius: "10px",
    marginBottom: "25px",
  },

  passedBanner: {
    background: "#e8f7e8",
    color: "#176b17",
  },

  failedBanner: {
    background: "#ffe8e8",
    color: "#a00000",
  },

  percentage: {
    fontSize: "32px",
    fontWeight: "700",
  },

  card: {
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "25px",
    marginBottom: "20px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },

  infoItem: {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
  },

  label: {
    fontSize: "13px",
    color: "#777",
  },

  value: {
    fontSize: "16px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },

  statCard: {
    padding: "20px",
    background: "#f5f5f5",
    borderRadius: "8px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  statValue: {
    fontSize: "22px",
  },

  actions: {
    marginTop: "25px",
  },
};

export default AdminResultDetails;