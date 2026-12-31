import React, { useState } from "react";
import "./Loginpage.css";
import logoIcon from "../Assets/Quick-plate.png";

function Loginpage({
  onBack,
  onSwitchToSignup,
  registeredUser,
  onLoginSuccess,
}) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoginError("");

    if (!registeredUser) {
      setLoginError("No registered account found. Please Sign Up first.");
      return;
    }

    const cleanInput = identifier.trim().toLowerCase();
    const matchesEmail =
      registeredUser.emailId.toLowerCase() === cleanInput;
    const matchesUserName =
      registeredUser.userName.toLowerCase() === cleanInput;

    if (!matchesEmail && !matchesUserName) {
      setLoginError("Email ID or User Name does not match your registered account.");
      return;
    }

    if (registeredUser.password !== password) {
      setLoginError("Incorrect password. Please try again.");
      return;
    }

    if (onLoginSuccess) {
      onLoginSuccess(registeredUser);
    } else if (onBack) {
      onBack();
    }
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    setResetSent(true);
  };

  return (
    <div className="login-container">
      {/* Top Branding Section */}
      <div className="login-brand">
        <div className="login-brand-header">
          <img src={logoIcon} alt="Quick plate logo" className="login-logo-img" />
          <h1>
            Quick <span>plate</span>
          </h1>
        </div>
      </div>

      {/* Centered Form Card */}
      <div className="login-form-section">
        {onBack && (
          <button type="button" className="back-home-btn" onClick={onBack}>
            Continue as Guest →
          </button>
        )}

        {isForgotPassword ? (
          <>
            <h1>Reset Password</h1>
            <p>Enter your registered email and we’ll send you a reset link.</p>

            {resetSent ? (
              <div style={{ marginTop: "24px" }}>
                <p
                  style={{
                    color: "#22c55e",
                    fontWeight: 600,
                    marginBottom: "18px",
                  }}
                >
                  ✓ Password reset link sent to <strong>{resetEmail}</strong>!
                </p>
                <button
                  type="button"
                  className="login-submit-btn"
                  style={{ width: "100%" }}
                  onClick={() => {
                    setIsForgotPassword(false);
                    setResetSent(false);
                    setResetEmail("");
                  }}
                >
                  Back to Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleResetSubmit}>
                <input
                  type="email"
                  placeholder="Enter your Email Address"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                />
                <button type="submit" className="login-submit-btn">
                  Send Reset Link
                </button>
                <p className="toggle-auth-text">
                  Remembered your password?{" "}
                  <a
                    href="#back-login"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsForgotPassword(false);
                    }}
                  >
                    Back to Login
                  </a>
                </p>
              </form>
            )}
          </>
        ) : (
          <>
            <h1>Welcome Back</h1>
            <p>Sign in with your registered Email ID or User Name.</p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Email ID or User Name"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  setLoginError("");
                }}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setLoginError("");
                }}
                required
              />

              {loginError && (
                <p style={{ color: "#f87171", fontSize: "13px", margin: 0 }}>
                  {loginError}
                </p>
              )}

              <div className="login-options">
                <label>
                  <input type="checkbox" /> Remember me
                </label>
                <a
                  href="#forgot"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsForgotPassword(true);
                  }}
                >
                  Forgot Password?
                </a>
              </div>

              <button type="submit" className="login-submit-btn">
                Login
              </button>
            </form>

            <p className="toggle-auth-text">
              Don't have an account?{" "}
              <a
                href="#signup"
                onClick={(e) => {
                  e.preventDefault();
                  if (onSwitchToSignup) onSwitchToSignup();
                }}
              >
                Sign Up
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Loginpage;
