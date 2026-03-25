import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState(null);

  const [popup, setPopup] = useState({ show: false, message: "", success: false });

  const handleRegister = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    if (profileImage) formData.append("profile_image", profileImage);

    try {
      const res = await API.post("auth/register.php", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setPopup({ show: true, message: res.data.message, success: res.data.status === "success" });

      if (res.data.status === "success") {
        setTimeout(() => navigate("/login"), 2000);
      }

    } catch (err) {
      setPopup({ show: true, message: "Error registering user", success: false });
      console.log(err);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setProfileImage(e.target.files[0])}
        />

        <button className="register-btn" onClick={handleRegister}>
          Register
        </button>

        <p className="login-link">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </div>

      {popup.show && (
        <div className={`popup ${popup.success ? "popup-success" : "popup-error"}`}>
          {popup.message}
          <span className="popup-close" onClick={() => setPopup({ ...popup, show: false })}>
            &times;
          </span>
        </div>
      )}
    </div>
  );
}

export default Register;