import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

const AnswerReview = () => {
  const { attemptId } = useParams();
  const [reviewData, setReviewData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnswerReview();
  }, [attemptId]);

  const fetchAnswerReview = async () => {
    try {
      const response = await api.get(`/student/attempts/${attemptId}/review`);
      setReviewData(response.data || []);
    } catch (err) {
      console.error("Failed to load review data", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{ padding: "28px" }}>Loading answer review...</div>;

  return (
    <div style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>
      <Link to={`/student/results/${attemptId}`} style={{ textDecoration: "none", color: "#4f46e5" }}>
        ← Back to Result Summary
      </Link>

      <h2 style={{ marginTop: "16px" }}>Detailed Answer Review</h2>
      <p style={{ color: "#666" }}>Examine correct answers and explanations for your attempt.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "24px" }}>
        {reviewData.length > 0 ? (
          reviewData.map((item, index) => {
            const isCorrect = item.isCorrect;
            return (
              <div
                key={item.questionId || index}
                style={{
                  backgroundColor: "#fff",
                  padding: "24px",
                  borderRadius: "8px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                  borderLeft: `5px solid ${isCorrect ? "#16a34a" : "#dc2626"}`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <h3 style={{ margin: 0, fontSize: "16px" }}>
                    {index + 1}. {item.questionText}
                  </h3>
                  <span
                    style={{
                      padding: "4px 8px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontWeight: "bold",
                      backgroundColor: isCorrect ? "#dcfce7" : "#fee2e2",
                      color: isCorrect ? "#15803d" : "#b91c1c",
                    }}
                  >
                    {isCorrect ? "CORRECT" : "INCORRECT"}
                  </span>
                </div>

                <div style={{ margin: "16px 0", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {item.options?.map((opt) => {
                    const isSelected = opt.id === item.selectedOptionId;
                    const isRightOption = opt.isCorrect;

                    let bg = "#f9fafb";
                    let border = "1px solid #e5e7eb";

                    if (isRightOption) {
                      bg = "#dcfce7";
                      border = "1px solid #86efac";
                    } else if (isSelected && !isRightOption) {
                      bg = "#fee2e2";
                      border = "1px solid #fca5a5";
                    }

                    return (
                      <div
                        key={opt.id}
                        style={{
                          padding: "10px 14px",
                          borderRadius: "6px",
                          backgroundColor: bg,
                          border: border,
                          fontSize: "14px",
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>{opt.optionText}</span>
                        {isRightOption && <span style={{ fontWeight: "bold", color: "#166534" }}>✓ Correct Answer</span>}
                        {isSelected && !isRightOption && <span style={{ fontWeight: "bold", color: "#991b1b" }}>✗ Your Answer</span>}
                      </div>
                    );
                  })}
                </div>

                {item.explanation && (
                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid #bbf7d0",
                      fontSize: "13px",
                      color: "#166534",
                      marginTop: "12px",
                    }}
                  >
                    <strong>💡 Explanation: </strong> {item.explanation}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <p>No detailed review available for this attempt.</p>
        )}
      </div>
    </div>
  );
};

export default AnswerReview;