import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Sidebar({ isOpen }) {
  const navigate = useNavigate();

  return (
    <div className={`app-sidebar ${isOpen ? "open" : "closed"}`}>

  <h2 className="app-logo">EduShare</h2>

  <div className="app-menu">
    <div onClick={() => navigate("/dashboard")}>📚 All Courses</div>
    <div onClick={() => navigate("/enrolled")}>📖 Enrolled</div>
    <div onClick={() => navigate("/completed")}>✅ Completed</div>
  </div>

  <div className="app-profile-link" onClick={() => navigate("/profile")}>
    👤 Profile
  </div>

</div>
  );
}

export default Sidebar;