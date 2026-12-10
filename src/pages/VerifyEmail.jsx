import { useState } from "react";
import "./VerifyEmail.css";

function VerifyEmail() {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      setMessage("Please enter a valid 6-digit code.");
      return;
    }

    setMessage("OTP verification will be connected to the backend soon.");
  };

  return (
    <div className="verify-page">
      <div className="verify-card">
        <div className="verify-icon">✉</div>

        <span className="verify-label">EMAIL VERIFICATION</span>

        <h1>Check your inbox.</h1>

        <p>
          We've sent a verification code to your email address.
          Enter the 6-digit code below to verify your account.
        </p>

        <form onSubmit={handleVerify}>
          <label htmlFor="otp">Verification code</label>

          <input
            id="otp"
            type="text"
            inputMode="numeric"
            maxLength="6"
            placeholder="000000"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, ""))
            }
          />

          <button type="submit">Verify email ↗</button>
        </form>

        {message && <div className="verify-message">{message}</div>}

        <div className="verify-resend">
          Didn't receive the code? <button type="button" onClick={() => setMessage("Resend functionality will be connected to the backend soon.")}>Resend code</button>
        </div>
      </div>
    </div>
  );
}

export default VerifyEmail;