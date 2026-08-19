import { useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function ResetPassword() {
  const [formData, setFormData] = useState({
    token: "",
    newPassword: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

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
      const response = await api.post(
        "/auth/reset-password",
        formData
      );

      setMessage(response.data);

      setFormData({
        token: "",
        newPassword: "",
      });
    } catch (error) {
      console.error(error);

      if (error.response?.data) {
        setMessage(error.response.data);
      } else {
        setMessage("Password reset failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
  <main className="auth-page">
    <section className="auth-hero">
      <div className="brand">Quizora</div>

      <div className="hero-content">
        <p className="hero-label">SECURE ACCOUNT RECOVERY</p>

        <h1>
          Create
          <br />
          a new
          <br />
          password.
        </h1>

        <p className="hero-description">
          Use your reset token and choose a new password to regain access to your account.
        </p>
      </div>
    </section>

    <section className="auth-form-section">
      <div className="auth-card">
        <p className="form-label">NEW PASSWORD</p>

        <h2>Reset password</h2>

        <p className="form-subtitle">
          Enter your reset token and choose a new password.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="token">Reset token</label>

            <input
              id="token"
              type="text"
              name="token"
              placeholder="Paste your reset token"
              value={formData.token}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="newPassword">New password</label>

            <input
              id="newPassword"
              type="password"
              name="newPassword"
              placeholder="Minimum 6 characters"
              value={formData.newPassword}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading ? "Resetting..." : "Reset password"}
          </button>
        </form>

        {message && <p className="form-message">{message}</p>}

        <p className="auth-switch">
          Back to{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  </main>
);
}

export default ResetPassword;