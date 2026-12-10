
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setSuccess("Details validated! Authentication is coming soon.");
  }

  return (
    <main className="login-page">
      <section className="login-visual">
        <Link to="/" className="login-brand">
          <span className="brand-symbol">A</span>
          AlgoMotion
        </Link>

        <div className="login-visual-content">
          <span className="login-kicker">LEARN DIFFERENTLY</span>
          <h1>
            Make algorithms
            <br />
            <span>make sense.</span>
          </h1>
          <p>
            Explore ideas, visualize logic and turn
            complex concepts into little moments of clarity.
          </p>
          <div className="login-decoration">A.</div>
        </div>

        <span className="login-footer">
          THINK · EXPLORE · UNDERSTAND
        </span>
      </section>

      <section className="login-form-side">
        <div className="login-form">
          <span className="login-kicker">WELCOME BACK</span>
          <h2>Good to see you.</h2>
          <p className="login-subtitle">
            Sign in to continue your learning journey.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="password-heading">
              <label htmlFor="password">Password</label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <div className="password-input-wrap">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <label className="remember-option">
              <input type="checkbox" />
              Remember me
            </label>

            {error && (
              <p className="login-feedback error-message" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="login-feedback success-message" role="status">
                {success}
              </p>
            )}

            <button type="submit" className="login-button">
              Sign in <span>↗</span>
            </button>
          </form>

          <div className="login-divider">
            <span>OR CONTINUE WITH</span>
          </div>

          <button type="button" className="google-button">
            Continue with Google
          </button>

          <p className="signup-text">
            New to AlgoMotion? <Link to="/signup">Create an account</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
