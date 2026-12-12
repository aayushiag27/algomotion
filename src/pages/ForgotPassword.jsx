
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setMessage("Redirecting you to the password reset page...");

    navigate("/reset-password");
  };

  return (
    <main className="forgot-page">
      <Link to="/" className="forgot-brand">
        <span className="brand-symbol">A</span>
        AlgoMotion
      </Link>

      <section className="forgot-card">
        <div className="forgot-icon">✳</div>

        <span className="forgot-kicker">PASSWORD RECOVERY</span>

        <h1>Forgot your password?</h1>

        <p className="forgot-description">
          It happens! Enter the email address associated with your account
          and we'll help you get back in.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="reset-email">Email address</label>

          <input
            id="reset-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {error && <p className="forgot-error">{error}</p>}
          {message && <p className="forgot-success">{message}</p>}

          <button type="submit" className="forgot-button">
            Send reset link <span>↗</span>
          </button>
        </form>

        <Link to="/login" className="back-to-login">
          ← Back to sign in
        </Link>
      </section>

      <p className="forgot-footer">
        THINK · EXPLORE · UNDERSTAND
      </p>
    </main>
  );
}
