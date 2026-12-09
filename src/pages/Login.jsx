import "./Login.css";
import { Link } from "react-router-dom";

export default function Login() {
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

          <form>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
            />

            <div className="password-heading">
              <label htmlFor="password">Password</label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
            />

            <label className="remember-option">
              <input type="checkbox" />
              Remember me
            </label>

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
