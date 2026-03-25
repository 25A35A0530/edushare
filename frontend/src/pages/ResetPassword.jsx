import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/ResetPassword.css";

function ResetPassword() {
  const navigate = useNavigate();

  const storedEmail = localStorage.getItem("reset_email");
  const [email] = useState(storedEmail);

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [step, setStep] = useState("request");
  const [timer, setTimer] = useState(300);

  const [popup, setPopup] = useState({ show: false, message: "", success: true });

  useEffect(() => {
    if (step === "otp" && timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [step, timer]);

  const handleRequestOTP = async () => {
    if (!email) return setPopup({ show: true, message: "Email not found", success: false });

    try {
      const res = await API.post("auth/resend_otp.php", { email });

      if (res.data.status === "otp_sent") {
        setStep("otp");
        setTimer(300);
        setPopup({ show: true, message: "OTP sent to your email", success: true });
      } else {
        setPopup({ show: true, message: res.data.message, success: false });
      }

    } catch (err) {
      console.log(err);
      setPopup({ show: true, message: "Failed to send OTP", success: false });
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp) return setPopup({ show: true, message: "Enter OTP", success: false });

    try {
      const res = await API.post("auth/verify_otp.php", { email, otp });
      if (res.data.status === "success") {
        setStep("reset");
        setPopup({ show: true, message: "OTP verified. Set new password.", success: true });
      } else {
        setPopup({ show: true, message: res.data.message, success: false });
      }
    } catch {
      setPopup({ show: true, message: "OTP verification failed", success: false });
    }
  };

  const handleResendOTP = async () => {
    await handleRequestOTP();
  };

  const handleReset = async () => {
    if (password !== confirm) {
      return setPopup({ show: true, message: "Passwords do not match", success: false });
    }

    try {
      const res = await API.post("auth/reset_password.php", { email, password, confirm_password: confirm });
      if (res.data.status === "success") {
        localStorage.removeItem("reset_email");
        setPopup({ show: true, message: "Password reset successfully", success: true });
        navigate("/login");
      } else {
        setPopup({ show: true, message: res.data.message, success: false });
      }
    } catch {
      setPopup({ show: true, message: "Error resetting password", success: false });
    }
  };

  return (
    <div className="reset-container">
      <div className="reset-card">
        <h2>
          {step === "request" && "Request OTP"}
          {step === "otp" && "Verify OTP"}
          {step === "reset" && "Reset Password"}
        </h2>

        <input
          type="email"
          value={email}
          readOnly
          style={{ background: "#f0f0f0", cursor: "not-allowed" }}
        />

        {step === "request" && (
          <button className="reset-btn" onClick={handleRequestOTP}>Send OTP</button>
        )}

        {step === "otp" && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <p>OTP expires in: {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}</p>
            <button className="reset-btn" onClick={handleVerifyOTP}>Verify OTP</button>
            <button
              className="reset-btn"
              onClick={handleResendOTP}
              disabled={timer > 0}
              style={{
                marginTop: "10px",
                background: timer > 0 ? "#888" : "#4e73df",
                cursor: timer > 0 ? "not-allowed" : "pointer",
                opacity: timer > 0 ? 0.7 : 1
              }}
            >
              Resend OTP
            </button>
          </>
        )}

        {step === "reset" && (
          <>
            <input
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
            <button className="reset-btn" onClick={handleReset}>Reset Password</button>
          </>
        )}

        <div className="reset-link">
          <span onClick={() => navigate("/login")}>Back to Login</span>
        </div>
      </div>

      {popup.show && (
        <div className={`mycourse-popup ${popup.success ? "mycourse-popup-success" : "mycourse-popup-error"}`}>
          {popup.message}
          <span className="mycourse-popup-close" onClick={() => setPopup({ ...popup, show: false })}>&times;</span>
        </div>
      )}
    </div>
  );
}

export default ResetPassword;