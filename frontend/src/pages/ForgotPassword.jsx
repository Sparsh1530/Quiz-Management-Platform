import { useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await api.post("/auth/forgot-password", {
        email,
      });

      setResetToken(response.data);
      setMessage("Reset request created successfully.");
    } catch (error) {
      console.error(error);

      if (error.response?.data) {
        setMessage(error.response.data);
      } else {
        setMessage("Unable to process request.");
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
        <p className="hero-label">ACCOUNT RECOVERY</p>

        <h1>
          Forgot
          <br />
          your
          <br />
          password?
        </h1>

        <p className="hero-description">
          Enter your registered email and we’ll help you reset your password securely.
        </p>
      </div>
    </section>

    <section className="auth-form-section">
      <div className="auth-card">
        <p className="form-label">RESET ACCESS</p>

        <h2>Forgot password</h2>

        <p className="form-subtitle">
          Enter the email associated with your account.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading ? "Processing..." : "Generate reset token"}
          </button>
        </form>

        {message && <p className="form-message">{message}</p>}

        {resetToken && (
          <div className="reset-token-box">
            <p>Development reset token</p>
            <code>{resetToken}</code>
          </div>
        )}

        <p className="auth-switch">
          Remembered your password?{" "}
          <Link to="/login">Back to login</Link>
        </p>
      </div>
    </section>
  </main>
);
}

export default ForgotPassword;