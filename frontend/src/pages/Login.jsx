import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("login");
  const [timer, setTimer] = useState(300);

  const [popup, setPopup] = useState({ show: false, message: "", success: false });

  useEffect(() => {
    if (step === "otp" && timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [step, timer]);

  const handleLogin = async () => {
    try {
      const res = await API.post("auth/login.php", { email, password });

      if (res.data.status === "otp_sent") {
        setStep("otp");
        setPopup({ show: true, message: "OTP sent", success: true });
      } else {
        setPopup({ show: true, message: res.data.message, success: false });
      }
    } catch (err) {
      setPopup({ show: true, message: "Error logging in", success: false });
    }
  };

  const handleVerifyOTP = async () => {
    try {
      const res = await API.post("auth/verify_otp.php", { email, otp });

      if (res.data.status === "success") {
        localStorage.setItem("user_id", res.data.user_id);
        navigate("/dashboard");
      } else {
        setPopup({ show: true, message: res.data.message, success: false });
      }
    } catch {
      setPopup({ show: true, message: "OTP verification failed", success: false });
    }
  };

  const handleResendOTP = async () => {
    await API.post("auth/resend_otp.php", { email });
    setTimer(300);
    setPopup({ show: true, message: "OTP resent", success: true });
  };

  const handleForgotPassword = () => {
    if (!email) {
      setPopup({ show: true, message: "Enter your email first", success: false });
      return;
    }
    localStorage.setItem("reset_email", email);
    navigate("/reset");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{step === "login" ? "Login" : "Verify OTP"}</h2>

        {step === "login" ? (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="login-btn" onClick={handleLogin}>
              Login
            </button>

            <p
              className="forgot-password"
              onClick={handleForgotPassword}
              style={{ cursor: "pointer", marginTop: "10px", color: "#4e73df" }}
            >
              Forgot Password?
            </p>
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <p style={{ marginTop: "10px" }}>
              OTP expires in: {Math.floor(timer / 60)}:
              {String(timer % 60).padStart(2, "0")}
            </p>

            <button className="login-btn" onClick={handleVerifyOTP}>
              Verify OTP
            </button>

            <button
              className="login-btn"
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
      </div>

      {popup.show && (
        <div className={`popup ${popup.success ? "popup-success" : "popup-error"}`}>
          {popup.message}
          <span onClick={() => setPopup({ ...popup, show: false })}>&times;</span>
        </div>
      )}
    </div>
  );
}

export default Login;