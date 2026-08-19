import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../services/api";

const QuizResult = () => {
  const { attemptId } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchResult = async () => {
    try {
      const res = await api.get(`/student/attempts/${attemptId}`);

      if (res.data) {
        setResult(normalizeResult(res.data));
        return;
      }

      loadLocalResult();
    } catch (error) {
      console.log("Backend result unavailable. Loading local result.");
      loadLocalResult();
    } finally {
      setLoading(false);
    }
  };

  const normalizeResult = (data) => {
    const score = Number(
      data.score ??
      data.correctAnswers ??
      data.correct ??
      0
    );

    const totalQuestions = Number(
      data.totalQuestions ??
      data.total ??
      data.questionCount ??
      20
    );

    const percentage =
      data.percentage !== undefined && data.percentage !== null
        ? Number(data.percentage)
        : totalQuestions > 0
        ? Math.round((score / totalQuestions) * 100)
        : 0;

    const passingScore = Number(
      data.passingScore ??
      data.passPercentage ??
      60
    );

    const passed =
      data.passed !== undefined
        ? Boolean(data.passed)
        : percentage >= passingScore;

    return {
      ...data,

      attemptId: data.attemptId ?? attemptId,

      quizId: String(data.quizId ?? ""),

      quizTitle:
        data.quizTitle ??
        data.quiz?.title ??
        "Subject Assessment",

      categoryName:
        data.categoryName ??
        data.category?.name ??
        "General",

      score,

      totalQuestions,

      percentage,

      passingScore,

      passed,

      date:
        data.date ??
        new Date(
          data.timestamp ?? Date.now()
        ).toLocaleDateString(),
    };
  };

  const loadLocalResult = () => {
    try {
      const history = JSON.parse(
        localStorage.getItem("quizAttempts") || "[]"
      );

      const matchingAttempt = history.find(
        (attempt) =>
          String(attempt.attemptId) === String(attemptId)
      );

      if (matchingAttempt) {
        setResult(normalizeResult(matchingAttempt));
        return;
      }

      const latest = localStorage.getItem("latestAttempt");

      if (latest) {
        setResult(normalizeResult(JSON.parse(latest)));
        return;
      }

      setResult(null);
    } catch (error) {
      console.error("Unable to load saved result:", error);
      setResult(null);
    }
  };

  useEffect(() => {
    fetchResult();
  }, [attemptId]);

  const handleRetake = () => {
    if (result?.quizId) {
      navigate(`/student/quizzes/${result.quizId}`);
    } else {
      navigate("/student/quizzes");
    }
  };

  if (loading) {
    return (
      <div
        style={{
          padding: "60px 24px",
          textAlign: "center",
          fontFamily: "Segoe UI, sans-serif",
        }}
      >
        <div style={{ fontSize: "36px" }}>⌛</div>

        <h2 style={{ color: "#0f172a" }}>
          Loading your result...
        </h2>

        <p style={{ color: "#64748b" }}>
          Please wait while we load your assessment performance.
        </p>
      </div>
    );
  }

  if (!result) {
    return (
      <div
        style={{
          padding: "60px 24px",
          maxWidth: "600px",
          margin: "0 auto",
          textAlign: "center",
          fontFamily: "Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            backgroundColor: "#ffffff",
            padding: "40px",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
          }}
        >
          <div style={{ fontSize: "48px" }}>🔍</div>

          <h2 style={{ color: "#0f172a" }}>
            Result Not Found
          </h2>

          <p style={{ color: "#64748b" }}>
            We couldn't find the result for this assessment attempt.
          </p>

          <Link
            to="/student/quizzes"
            style={{
              display: "inline-block",
              padding: "12px 24px",
              backgroundColor: "#4f46e5",
              color: "#ffffff",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            ← Back to Assessments
          </Link>
        </div>
      </div>
    );
  }

  const scoreColor = result.passed
    ? "#166534"
    : "#991b1b";

  const statusBackground = result.passed
    ? "#dcfce7"
    : "#fee2e2";

  return (
    <div
      style={{
        padding: "40px 24px",
        maxWidth: "850px",
        margin: "0 auto",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <Link
        to="/student/quizzes"
        style={{
          color: "#4f46e5",
          textDecoration: "none",
          fontWeight: "600",
        }}
      >
        ← Back to Assessments
      </Link>

      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          padding: "36px",
          marginTop: "20px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        }}
      >
        {/* HEADER */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "28px",
          }}
        >
          <div style={{ fontSize: "56px" }}>
            {result.passed ? "🎉" : "📚"}
          </div>

          <h1
            style={{
              fontSize: "28px",
              color: "#0f172a",
              margin: "8px 0",
            }}
          >
            {result.passed
              ? "Assessment Passed!"
              : "Assessment Completed"}
          </h1>

          <p style={{ color: "#64748b" }}>
            {result.passed
              ? "Great job! You successfully cleared this assessment."
              : "Keep practicing and try again to improve your score."}
          </p>

          <div>
            <span
              style={{
                display: "inline-block",
                backgroundColor: "#e0e7ff",
                color: "#3730a3",
                padding: "5px 12px",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: "700",
                marginRight: "8px",
              }}
            >
              {result.categoryName}
            </span>

            <span
              style={{
                color: "#64748b",
                fontSize: "13px",
              }}
            >
              {result.quizTitle}
            </span>
          </div>
        </div>

        {/* SCORE */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "150px",
              height: "150px",
              borderRadius: "50%",
              border: `10px solid ${
                result.passed ? "#86efac" : "#fecaca"
              }`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#f8fafc",
            }}
          >
            <span
              style={{
                fontSize: "34px",
                fontWeight: "800",
                color: scoreColor,
              }}
            >
              {result.percentage}%
            </span>

            <span
              style={{
                fontSize: "12px",
                color: "#64748b",
                fontWeight: "600",
              }}
            >
              SCORE
            </span>
          </div>
        </div>

        {/* STATISTICS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "16px",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              backgroundColor: "#f8fafc",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                color: "#64748b",
                fontWeight: "700",
              }}
            >
              CORRECT ANSWERS
            </div>

            <div
              style={{
                fontSize: "24px",
                fontWeight: "800",
                color: "#166534",
                marginTop: "6px",
              }}
            >
              {result.score}
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#f8fafc",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                color: "#64748b",
                fontWeight: "700",
              }}
            >
              TOTAL QUESTIONS
            </div>

            <div
              style={{
                fontSize: "24px",
                fontWeight: "800",
                marginTop: "6px",
              }}
            >
              {result.totalQuestions}
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#f8fafc",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                color: "#64748b",
                fontWeight: "700",
              }}
            >
              PASSING SCORE
            </div>

            <div
              style={{
                fontSize: "24px",
                fontWeight: "800",
                color: "#3730a3",
                marginTop: "6px",
              }}
            >
              {result.passingScore}%
            </div>
          </div>
        </div>

        {/* STATUS */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "8px 20px",
              borderRadius: "20px",
              backgroundColor: statusBackground,
              color: scoreColor,
              fontWeight: "800",
            }}
          >
            {result.passed
              ? "✓ PASSED"
              : "✗ NOT PASSED"}
          </span>
        </div>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            fontSize: "13px",
            marginBottom: "28px",
          }}
        >
          Attempt completed on {result.date}
        </p>

        {/* ACTION BUTTONS */}

        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
            paddingTop: "20px",
            borderTop: "1px solid #e2e8f0",
          }}
        >
          <Link
            to={`/student/attempts/${attemptId}/review`}
            style={{
              padding: "12px 22px",
              backgroundColor: "#0f172a",
              color: "#ffffff",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            📝 Review Answers
          </Link>

          <button
            onClick={handleRetake}
            style={{
              padding: "12px 22px",
              backgroundColor: "#4f46e5",
              color: "#ffffff",
              borderRadius: "8px",
              border: "none",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            🔄 Retake Assessment
          </button>

          <Link
            to="/student/history"
            style={{
              padding: "12px 22px",
              backgroundColor: "#f1f5f9",
              color: "#334155",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            📜 Attempt History
          </Link>

          <Link
            to="/student/dashboard"
            style={{
              padding: "12px 22px",
              backgroundColor: "#ffffff",
              color: "#334155",
              border: "1px solid #cbd5e1",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            📊 Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default QuizResult;