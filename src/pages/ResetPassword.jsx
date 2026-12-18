import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./ResetPassword.css";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleReset = (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setMessage("Password updated successfully!");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="reset-page">
      <div className="reset-card">
        <div className="reset-icon">✦</div>

        <span className="reset-label">CREATE NEW PASSWORD</span>

        <h1>A fresh start.</h1>

        <p>
          Choose a strong new password for your AlgoMotion account.
          Make sure it's something you can remember.
        </p>

        <form onSubmit={handleReset}>
          <label htmlFor="new-password">New password</label>

          <div className="reset-password-field">
            <input
              id="new-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <label htmlFor="confirm-password">Confirm new password</label>

          <input
            id="confirm-password"
            type={showPassword ? "text" : "password"}
            placeholder="Re-enter new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {error && <div className="reset-message">{error}</div>}

          <button className="reset-submit" type="submit">
            Reset password ↗
          </button>
        </form>

        {message && <div className="reset-message">{message}</div>}

        <div className="reset-back">
          Remember your password? <Link to="/login">Back to login</Link>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
