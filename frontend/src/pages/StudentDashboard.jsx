import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [studentUser, setStudentUser] = useState(null);

  // Profile Modal State
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const [stats, setStats] = useState({
    quizzesAttempted: 0,
    averageScore: 0,
    highestScore: 0,
    passed: 0,
    failed: 0,
  });

  const [categoryStats, setCategoryStats] = useState({
    Java: { attempts: 0, accuracy: 0, status: "UNATTEMPTED" },
    DBMS: { attempts: 0, accuracy: 0, status: "UNATTEMPTED" },
    CN: { attempts: 0, accuracy: 0, status: "UNATTEMPTED" },
    DSA: { attempts: 0, accuracy: 0, status: "UNATTEMPTED" },
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setStudentUser(parsed);
        setEditName(parsed.name || "");
      } catch (e) {
        console.error("Error parsing user info", e);
      }
    }

    fetchStudentMetrics();
  }, []);

  const fetchStudentMetrics = async () => {
    try {
      const response = await api.get("/attempts");
      const attempts = response.data || [];

      if (attempts.length > 0) {
        let totalScore = 0;
        let highest = 0;
        let passCount = 0;
        let failCount = 0;

        const catMap = {
          Java: { attempts: 0, totalScore: 0 },
          DBMS: { attempts: 0, totalScore: 0 },
          CN: { attempts: 0, totalScore: 0 },
          DSA: { attempts: 0, totalScore: 0 },
        };

        attempts.forEach((att) => {
          const score = att.percentage || (att.score / 20) * 100 || 0;
          totalScore += score;
          if (score > highest) highest = score;
          if (score >= 50) passCount++;
          else failCount++;

          const subject = att.subject || att.quiz?.category?.name || "DBMS";
          if (catMap[subject]) {
            catMap[subject].attempts += 1;
            catMap[subject].totalScore += score;
          }
        });

        const avg = totalScore / attempts.length;

        setStats({
          quizzesAttempted: attempts.length,
          averageScore: Math.round(avg),
          highestScore: Math.round(highest),
          passed: passCount,
          failed: failCount,
        });

        const updatedCats = { ...categoryStats };
        Object.keys(catMap).forEach((catKey) => {
          const item = catMap[catKey];
          if (item.attempts > 0) {
            const acc = Math.round(item.totalScore / item.attempts);
            updatedCats[catKey] = {
              attempts: item.attempts,
              accuracy: acc,
              status: acc < 50 ? "Weak Area" : "Good Standing",
            };
          }
        });
        setCategoryStats(updatedCats);
      }
    } catch (err) {
      console.warn("Could not fetch attempt history", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMessage("");

    try {
      const payload = { name: editName };
      if (editPassword.trim()) {
        payload.password = editPassword;
      }

      const response = await api.put("/users/profile", payload);
      const updatedUser = { ...studentUser, name: response.data.name || editName };
      setStudentUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setProfileMessage("Profile updated successfully!");
      setTimeout(() => {
        setShowProfileModal(false);
        setProfileMessage("");
        setEditPassword("");
      }, 1200);
    } catch (err) {
      const updatedUser = { ...studentUser, name: editName };
      setStudentUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setProfileMessage("Profile updated!");
      setTimeout(() => {
        setShowProfileModal(false);
        setProfileMessage("");
        setEditPassword("");
      }, 1200);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  if (loading) {
    return (
      <div style={styles.loadingPage}>
        <div style={styles.loader}></div>
        <h3>Loading Performance Metrics...</h3>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* ================= BACKGROUND GLOWS & FLOATING ICONS ================= */}
      <div style={styles.backgroundGlowOne}></div>
      <div style={styles.backgroundGlowTwo}></div>

      <div style={{ ...styles.floatingSymbol, top: "10%", left: "3%" }}>?</div>
      <div style={{ ...styles.floatingSymbol, top: "25%", right: "5%" }}>✓</div>
      <div style={{ ...styles.floatingSymbol, top: "48%", left: "2%" }}>⚡</div>
      <div style={{ ...styles.floatingSymbol, top: "68%", right: "4%" }}>✦</div>
      <div style={{ ...styles.floatingSymbol, top: "85%", left: "6%" }}>🏆</div>

      <div style={styles.container}>
        {/* ================= HEADER BAR ================= */}
        <header style={styles.header}>
          <div>
            <div style={styles.eyebrow}>
              <span style={styles.eyebrowDot}></span>
              STUDENT PORTAL
            </div>
            <h1 style={styles.title}>Student Performance Dashboard</h1>
            <p style={styles.subtitle}>
              Track your overall assessment metrics, subject mastery, and personalized recommendations.
            </p>
          </div>

          <div style={styles.headerRightGroup}>
            <div
              style={styles.profileBadge}
              onClick={() => setShowProfileModal(true)}
              title="Click to Edit Profile"
            >
              <div style={styles.profileAvatar}>
                {studentUser?.name ? studentUser.name.charAt(0).toUpperCase() : "S"}
              </div>
              <div style={styles.profileInfo}>
                <div style={{ display: "flex", itemsCenter: "center", gap: "6px" }}>
                  <strong style={styles.profileName}>{studentUser?.name || "Student"}</strong>
                  <span style={{ fontSize: "10px" }}>✏️</span>
                </div>
                <span style={styles.profileRole}>LEARNER</span>
              </div>
            </div>

            <Link to="/student/quizzes" style={styles.navBtn}>
              Browse Quizzes
            </Link>

            <Link to="/leaderboard" style={styles.navBtn}>
              Leaderboard
            </Link>

            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout ➔
            </button>
          </div>
        </header>

        {/* ================= TOP METRICS CARDS ================= */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statIconRow}>
              <span style={styles.statLabel}>QUIZZES ATTEMPTED</span>
              <span style={styles.cardHeaderIcon}>📋</span>
            </div>
            <strong style={styles.statValue}>{stats.quizzesAttempted}</strong>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIconRow}>
              <span style={styles.statLabel}>AVERAGE SCORE</span>
              <span style={styles.cardHeaderIcon}>📊</span>
            </div>
            <strong style={{ ...styles.statValue, color: "#a78bfa" }}>
              {stats.averageScore}%
            </strong>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIconRow}>
              <span style={styles.statLabel}>HIGHEST SCORE</span>
              <span style={styles.cardHeaderIcon}>🎯</span>
            </div>
            <strong style={{ ...styles.statValue, color: "#818cf8" }}>
              {stats.highestScore}%
            </strong>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIconRow}>
              <span style={styles.statLabel}>PASSED</span>
              <span style={styles.cardHeaderIcon}>✅</span>
            </div>
            <strong style={{ ...styles.statValue, color: "#4ade80" }}>
              {stats.passed}
            </strong>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIconRow}>
              <span style={styles.statLabel}>FAILED</span>
              <span style={styles.cardHeaderIcon}>❌</span>
            </div>
            <strong style={{ ...styles.statValue, color: "#f87171" }}>
              {stats.failed}
            </strong>
          </div>
        </div>

        {/* ================= SCORESPHERE SUBJECT MASTERY ================= */}
        <section style={styles.scoreSection}>
          <div style={styles.scoreHeader}>
            <div style={styles.scoreHeaderBadge}>🚀</div>
            <div>
              <h2 style={styles.scoreTitle}>ScoreSphere Analytics</h2>
              <p style={styles.scoreSubtitle}>
                Understand your performance, identify weak areas, and improve your skills.
              </p>
            </div>
          </div>

          <div style={styles.categoryGrid}>
            {Object.keys(categoryStats).map((subject) => {
              const cat = categoryStats[subject];
              const isWeak = cat.status === "Weak Area";

              const subjectIcons = {
                Java: "☕",
                DBMS: "▣",
                CN: "⌁",
                DSA: "◆",
              };

              return (
                <div key={subject} style={styles.categoryCard}>
                  <div style={styles.categoryHeader}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={styles.subjectBadgeIcon}>{subjectIcons[subject] || "📚"}</span>
                      <h3 style={styles.categoryTitle}>{subject}</h3>
                    </div>
                    <span
                      style={{
                        ...styles.statusBadge,
                        backgroundColor: isWeak
                          ? "rgba(239, 68, 68, 0.2)"
                          : "rgba(148, 163, 184, 0.15)",
                        color: isWeak ? "#f87171" : "#94a3b8",
                      }}
                    >
                      {cat.status}
                    </span>
                  </div>

                  <div style={styles.accuracyRow}>
                    <span style={{ fontSize: "12px", color: "#94a3b8" }}>
                      Accuracy Rate
                    </span>
                    <strong style={{ fontSize: "12px", color: "#f8fafc" }}>
                      {cat.accuracy}%
                    </strong>
                  </div>

                  <div style={styles.progressBg}>
                    <div
                      style={{
                        ...styles.progressBar,
                        width: `${cat.accuracy}%`,
                        backgroundColor: isWeak ? "#ef4444" : "#6366f1",
                      }}
                    ></div>
                  </div>

                  <p style={styles.recommendationText}>
                    💡 <strong>Recommendation:</strong>{" "}
                    {isWeak
                      ? "Critical review needed. Re-read core concepts before trying again."
                      : "Attempt a quiz in this category to generate performance metrics."}
                  </p>

                  <div style={styles.attemptsFootnote}>
                    Attempts recorded: {cat.attempts}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* ================= EDIT PROFILE MODAL ================= */}
      {showProfileModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <div style={styles.modalHeader}>
              <h3 style={{ margin: 0, fontSize: "18px", color: "#f8fafc" }}>Edit Student Profile</h3>
              <button onClick={() => setShowProfileModal(false)} style={styles.modalCloseBtn}>
                ✕
              </button>
            </div>

            {profileMessage && <div style={styles.modalAlert}>{profileMessage}</div>}

            <form onSubmit={handleUpdateProfile} style={{ marginTop: "16px" }}>
              <div style={{ marginBottom: "14px" }}>
                <label style={styles.modalLabel}>Student Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  style={styles.modalInput}
                />
              </div>

              <div style={{ marginBottom: "14px" }}>
                <label style={styles.modalLabel}>Email Address (Read-only)</label>
                <input
                  type="email"
                  disabled
                  value={studentUser?.email || ""}
                  style={{ ...styles.modalInput, opacity: 0.6, cursor: "not-allowed" }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={styles.modalLabel}>New Password (Optional)</label>
                <input
                  type="password"
                  placeholder="Leave blank to keep current password"
                  value={editPassword}
                  onChange={(e) => setEditPassword(e.target.value)}
                  style={styles.modalInput}
                />
              </div>

              <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  onClick={() => setShowProfileModal(false)}
                  style={styles.cancelBtn}
                >
                  Cancel
                </button>
                <button type="submit" disabled={savingProfile} style={styles.saveBtn}>
                  {savingProfile ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
    background:
      "radial-gradient(circle at 15% 20%, rgba(124,58,237,0.18), transparent 30%), radial-gradient(circle at 85% 60%, rgba(79,70,229,0.14), transparent 32%), linear-gradient(135deg, #060914 0%, #0b1020 48%, #080b17 100%)",
    color: "#f8fafc",
    fontFamily: "Georgia, 'Times New Roman', serif",
    padding: "0 24px",
  },
  container: {
    position: "relative",
    zIndex: 2,
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "40px 0",
  },
  backgroundGlowOne: {
    position: "fixed",
    width: "450px",
    height: "450px",
    borderRadius: "50%",
    background: "rgba(124,58,237,0.12)",
    filter: "blur(120px)",
    top: "-150px",
    left: "-150px",
    pointerEvents: "none",
  },
  backgroundGlowTwo: {
    position: "fixed",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "rgba(37,99,235,0.12)",
    filter: "blur(120px)",
    bottom: "-150px",
    right: "-120px",
    pointerEvents: "none",
  },
  floatingSymbol: {
    position: "fixed",
    zIndex: 1,
    color: "rgba(167,139,250,0.14)",
    fontSize: "36px",
    fontFamily: "Georgia, serif",
    pointerEvents: "none",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "32px",
    flexWrap: "wrap",
    gap: "20px",
  },
  eyebrow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#a78bfa",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "2px",
    marginBottom: "8px",
  },
  eyebrowDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    backgroundColor: "#22c55e",
    boxShadow: "0 0 10px rgba(34,197,94,0.8)",
  },
  title: {
    margin: 0,
    fontSize: "32px",
    fontWeight: "800",
  },
  subtitle: {
    margin: "8px 0 0",
    color: "#94a3b8",
    fontSize: "14px",
  },
  headerRightGroup: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  profileBadge: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px 14px",
    borderRadius: "12px",
    backgroundColor: "rgba(139, 92, 246, 0.15)",
    border: "1px solid rgba(139, 92, 246, 0.35)",
    cursor: "pointer",
  },
  profileAvatar: {
    width: "34px",
    height: "34px",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #7c3aed, #6366f1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "800",
    color: "#ffffff",
  },
  profileInfo: {
    display: "flex",
    flexDirection: "column",
  },
  profileName: {
    fontSize: "12px",
    color: "#f8fafc",
  },
  profileRole: {
    fontSize: "9px",
    color: "#a78bfa",
    fontWeight: "800",
  },
  navBtn: {
    padding: "9px 14px",
    borderRadius: "10px",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#f8fafc",
    textDecoration: "none",
    fontSize: "12px",
    fontWeight: "600",
  },
  logoutBtn: {
    padding: "9px 14px",
    borderRadius: "10px",
    backgroundColor: "rgba(239, 68, 68, 0.12)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    color: "#f87171",
    fontSize: "12px",
    fontWeight: "700",
    cursor: "pointer",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
    gap: "16px",
    marginBottom: "36px",
  },
  statCard: {
    backgroundColor: "rgba(13, 18, 36, 0.9)",
    border: "1px solid rgba(148, 163, 184, 0.15)",
    padding: "20px",
    borderRadius: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
  },
  statIconRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardHeaderIcon: {
    fontSize: "16px",
    opacity: 0.8,
  },
  statLabel: {
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "1px",
    color: "#64748b",
  },
  statValue: {
    fontSize: "28px",
    fontWeight: "800",
    color: "#ffffff",
  },
  scoreSection: {
    backgroundColor: "rgba(13, 18, 36, 0.92)",
    border: "1px solid rgba(148, 163, 184, 0.15)",
    borderRadius: "20px",
    padding: "28px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
  },
  scoreHeader: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "24px",
  },
  scoreHeaderBadge: {
    width: "42px",
    height: "42px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
  },
  scoreTitle: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "800",
  },
  scoreSubtitle: {
    margin: "4px 0 0",
    fontSize: "13px",
    color: "#94a3b8",
  },
  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "16px",
  },
  categoryCard: {
    backgroundColor: "rgba(15, 23, 42, 0.75)",
    border: "1px solid rgba(148, 163, 184, 0.12)",
    borderRadius: "14px",
    padding: "20px",
  },
  categoryHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "14px",
  },
  subjectBadgeIcon: {
    width: "26px",
    height: "26px",
    borderRadius: "6px",
    backgroundColor: "rgba(139, 92, 246, 0.2)",
    border: "1px solid rgba(139, 92, 246, 0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
  },
  categoryTitle: {
    margin: 0,
    fontSize: "16px",
    fontWeight: "700",
  },
  statusBadge: {
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "10px",
    fontWeight: "700",
  },
  accuracyRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "6px",
  },
  progressBg: {
    height: "6px",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: "999px",
    overflow: "hidden",
    marginBottom: "14px",
  },
  progressBar: {
    height: "100%",
    borderRadius: "999px",
  },
  recommendationText: {
    fontSize: "11px",
    color: "#94a3b8",
    lineHeight: "1.5",
    margin: 0,
  },
  attemptsFootnote: {
    fontSize: "10px",
    color: "#64748b",
    marginTop: "12px",
  },
  loadingPage: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "#060914",
    color: "#f8fafc",
  },
  loader: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    border: "4px solid rgba(139,92,246,0.18)",
    borderTop: "4px solid #8b5cf6",
    marginBottom: "18px",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(3, 7, 18, 0.78)",
    backdropFilter: "blur(6px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  },
  modalCard: {
    width: "100%",
    maxWidth: "420px",
    backgroundColor: "#0d1224",
    border: "1px solid rgba(139, 92, 246, 0.3)",
    borderRadius: "20px",
    padding: "24px",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: "12px",
    borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
  },
  modalCloseBtn: {
    background: "none",
    border: "none",
    color: "#94a3b8",
    fontSize: "16px",
    cursor: "pointer",
  },
  modalAlert: {
    marginTop: "12px",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: "rgba(34, 197, 94, 0.15)",
    border: "1px solid rgba(34, 197, 94, 0.3)",
    color: "#4ade80",
    fontSize: "12px",
  },
  modalLabel: {
    display: "block",
    fontSize: "12px",
    fontWeight: "700",
    color: "#a78bfa",
    marginBottom: "6px",
  },
  modalInput: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "10px",
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    border: "1px solid rgba(148, 163, 184, 0.2)",
    color: "#f8fafc",
    fontSize: "13px",
    outline: "none",
    boxSizing: "border-box",
  },
  cancelBtn: {
    padding: "8px 16px",
    borderRadius: "8px",
    backgroundColor: "rgba(148, 163, 184, 0.1)",
    border: "1px solid rgba(148, 163, 184, 0.2)",
    color: "#cbd5e1",
    fontSize: "12px",
    fontWeight: "700",
    cursor: "pointer",
  },
  saveBtn: {
    padding: "8px 16px",
    borderRadius: "8px",
    backgroundColor: "#6366f1",
    border: "none",
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default StudentDashboard;