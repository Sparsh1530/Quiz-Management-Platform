import { useState } from "react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", formData);

      // Store JWT token and user info
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data));

      // Redirect based on role
      const role = response.data.role;
      if (role === "ADMIN" || role === "ROLE_ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/student/dashboard");
      }
    } catch (error) {
      console.error(error);

      if (error.response?.data) {
        setMessage(
          typeof error.response.data === "string"
            ? error.response.data
            : error.response.data.message || "Invalid email or password."
        );
      } else {
        setMessage("Sign in failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">

      {/* ================= LEFT SIDE ================= */}

      <section className="auth-hero">

        <div className="education-icons">
          <span className="edu-icon icon-1">?</span>
          <span className="edu-icon icon-2">✓</span>
          <span className="edu-icon icon-3">✦</span>
          <span className="edu-icon icon-4">⚡</span>
          <span className="edu-icon icon-5">★</span>
          <span className="edu-icon icon-6">◈</span>
          <span className="edu-icon icon-7">+</span>
          <span className="edu-icon icon-8">◆</span>
          <span className="edu-icon icon-9">◎</span>
          <span className="edu-icon icon-10">✎</span>
          <span className="edu-icon icon-11">🎯</span>
          <span className="edu-icon icon-12">🏆</span>
        </div>

        <div className="hero-grid"></div>

        <div className="hero-glow glow-one"></div>
        <div className="hero-glow glow-two"></div>
        <div className="hero-glow glow-three"></div>

        <div className="brand">
          <span className="brand-mark">Q</span>
          <span>QuizSphere</span>
        </div>

        <div className="hero-content">

          <div className="hero-label">
            <span className="label-dot"></span>
            ONLINE ASSESSMENT PLATFORM
          </div>

          <h1>
            THINK.
            <br />
            <span>SOLVE.</span>
            <br />
            SUCCEED.
          </h1>

          <p className="hero-description">
            Test your knowledge across Java, DBMS,
            Computer Networks, DSA and more.
          </p>

          <div className="subject-tags">

            <span>
              <b>☕</b> Java
            </span>

            <span>
              <b>▣</b> DBMS
            </span>

            <span>
              <b>⌁</b> CN
            </span>

            <span>
              <b>◆</b> DSA
            </span>

          </div>

        </div>

      </section>

      {/* ================= LOGIN FORM ================= */}

      <section className="auth-form-section">

        <div className="auth-card">

          <div className="mobile-brand">
            <span className="brand-mark">Q</span>
            QuizSphere
          </div>

          <div className="form-label">
            WELCOME BACK
          </div>

          <h2>
            Sign in to your
            <br />
            <span>QuizSphere account.</span>
          </h2>

          <p className="form-subtitle">
            Continue your learning journey.
          </p>

          <form onSubmit={handleSubmit}>

            {/* Email */}

            <div className="form-group">

              <label htmlFor="email">
                Email address
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  ✉
                </span>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

            {/* Password */}

            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  🔒
                </span>

                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >
              <span>
                {loading
                  ? "Signing in..."
                  : "Sign in"}
              </span>

              {!loading && (
                <span className="button-arrow">
                  →
                </span>
              )}

            </button>

          </form>

          {message && (
            <p className="form-message">
              {message}
            </p>
          )}

          <div className="divider">
            <span></span>
            <p>SECURE ASSESSMENT PLATFORM</p>
            <span></span>
          </div>

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">
              Create account
            </Link>
          </p>

        </div>

      </section>

    </main>
  );
}

export default Login;