
import React, { useState } from "react";
import "./Loginpage.css";
import logoIcon from "../Assets/Quick-plate.png";

const API_BASE_URL =
  "http://staging.maamaas.com:8080/subscription/api/user/registration";

function Signup({ onBack, onSwitchToLogin, onSignupComplete }) {
  const [formData, setFormData] = useState({
    userName: "",
    password: "",
    emailId: "",
    mobileNumber: "",
    role: "ROLE_USER",
    userType: "PERSONAL",
    referralCodeUsed: "",
    companyName: "",
    termsAndConditions: false,
  });

  const [pendingPayload, setPendingPayload] = useState(null);
  const [otp, setOtp] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Step 1: Send registration details to backend to trigger OTP
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.termsAndConditions) {
      setErrorMsg("Please agree to the Terms and Conditions.");
      return;
    }

    // Remove country code and spaces, keeping the last 10 digits
    const cleanMobile = formData.mobileNumber
      .replace(/\D/g, "")
      .slice(-10);

    if (cleanMobile.length !== 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }

    const signupPayload = {
      userName: formData.userName.trim(),
      password: formData.password,
      emailId: formData.emailId.trim(),
      mobileNumber: cleanMobile,
      userType: formData.userType,
      role: formData.role,
      referralCodeUsed: formData.referralCodeUsed.trim(),
      termsAndConditions: Boolean(formData.termsAndConditions),
      registeredTime: new Date().toISOString(),
      companyName: formData.companyName.trim(),
    };

    setIsLoading(true);

    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signupPayload),
      });

      const responseText = await response.text();

      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(
          data.message || `Registration failed (${response.status})`
        );
      }

      console.log("Registration API Success:", data);

      setPendingPayload(signupPayload);
      setOtp("");
    } catch (err) {
      console.error("Registration API Error:", err);
      setErrorMsg(err.message || "Failed to connect to backend.");
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Verify OTP with query parameters
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (otp.trim().length < 4) {
      setErrorMsg("Please enter the valid OTP received on your mobile.");
      return;
    }

    setIsLoading(true);

    try {
      const verifyUrl = `${API_BASE_URL}/verifyotp?mobile=${encodeURIComponent(
        pendingPayload.mobileNumber
      )}&otp=${encodeURIComponent(otp.trim())}`;

      const response = await fetch(verifyUrl, {
        method: "POST",
        headers: {
          Accept: "*/*",
        },
      });

      const responseText = await response.text();

      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(
          data.message || `OTP verification failed (${response.status})`
        );
      }

      console.log("OTP Verified:", data);

      if (onSignupComplete) {
        onSignupComplete(pendingPayload);
      } else if (onBack) {
        onBack();
      }
    } catch (err) {
      console.error("OTP Verify Error:", err);
      setErrorMsg(err.message || "Invalid OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-brand">
        <div className="login-brand-header">
          <img
            src={logoIcon}
            alt="Quick plate logo"
            className="login-logo-img"
          />

          <h1>
            Quick <span>plate</span>
          </h1>
        </div>
      </div>

      <div className="login-form-section">
        {onBack && (
          <button
            type="button"
            className="back-home-btn"
            onClick={onBack}
          >
            Continue as Guest →
          </button>
        )}

        {pendingPayload ? (
          <>
            <h1>Verify OTP</h1>

            <p>
              Enter the OTP sent to{" "}
              <strong style={{ color: "#ff8a5b" }}>
                {pendingPayload.mobileNumber}
              </strong>
              .
            </p>

            <form onSubmit={handleVerifyOtp}>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter OTP (e.g. 760414)"
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value.replace(/\D/g, ""));
                  setErrorMsg("");
                }}
                style={{
                  textAlign: "center",
                  letterSpacing: "6px",
                  fontSize: "18px",
                  fontWeight: "700",
                }}
                required
              />

              {errorMsg && (
                <p
                  style={{
                    color: "#f87171",
                    fontSize: "13px",
                    margin: 0,
                  }}
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="login-submit-btn"
                disabled={isLoading}
              >
                {isLoading ? "Verifying..." : "OK"}
              </button>

              <p className="toggle-auth-text">
                Entered wrong number?{" "}
                <a
                  href="#edit-signup"
                  onClick={(e) => {
                    e.preventDefault();
                    setPendingPayload(null);
                    setErrorMsg("");
                  }}
                >
                  Edit Details
                </a>
              </p>
            </form>
          </>
        ) : (
          <>
            <h1>Create an Account</h1>

            <p>
              Enter your details to get started with Quick plate.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="userName"
                placeholder="User Name (e.g. krishna)"
                value={formData.userName}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="emailId"
                placeholder="Email ID (e.g. krishnakummitha7@gmail.com)"
                value={formData.emailId}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="mobileNumber"
                placeholder="10-digit Mobile Number (e.g. 9866709624)"
                maxLength={10}
                value={formData.mobileNumber}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    mobileNumber: e.target.value.replace(/\D/g, ""),
                  }))
                }
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <div className="select-row-grid">
                <select
                  name="userType"
                  value={formData.userType}
                  onChange={handleChange}
                  className="auth-select"
                  required
                >
                  <option value="PERSONAL">
                    Type: PERSONAL
                  </option>

                  <option value="BUSINESS">
                    Type: BUSINESS
                  </option>
                </select>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="auth-select"
                  required
                >
                  <option value="ROLE_USER">
                    Role: User
                  </option>

                  <option value="ROLE_KITCHEN">
                    Role: Kitchen
                  </option>

                  <option value="ROLE_DELIVERY">
                    Role: Rider
                  </option>
                </select>
              </div>

              <input
                type="text"
                name="companyName"
                placeholder="Company Name (Optional)"
                value={formData.companyName}
                onChange={handleChange}
              />

              <input
                type="text"
                name="referralCodeUsed"
                placeholder="Referral Code (Optional)"
                value={formData.referralCodeUsed}
                onChange={handleChange}
              />

              <div className="login-options">
                <label>
                  <input
                    type="checkbox"
                    name="termsAndConditions"
                    checked={formData.termsAndConditions}
                    onChange={handleChange}
                    required
                  />

                  I Agree to Terms &amp; Conditions
                </label>
              </div>

              {errorMsg && (
                <p
                  style={{
                    color: "#f87171",
                    fontSize: "13px",
                    margin: 0,
                  }}
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="login-submit-btn"
                disabled={isLoading}
              >
                {isLoading ? "Sending OTP..." : "Sign Up"}
              </button>

              <p className="toggle-auth-text">
                Already have an account?{" "}

                <a
                  href="#login"
                  onClick={(e) => {
                    e.preventDefault();

                    if (onSwitchToLogin) {
                      onSwitchToLogin();
                    }
                  }}
                >
                  Login
                </a>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default Signup;
