import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import API from "../services/api";
import "../styles/Dashboard.css";
import "../styles/Profile.css";

function Profile() {
  const navigate = useNavigate();
  const user_id = localStorage.getItem("user_id");

  const [user, setUser] = useState({});

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await API.get(`auth/get_user.php?user_id=${user_id}`);
      setUser(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const [stats, setStats] = useState({
    enrolled: 0,
    completed: 0,
  });

  const fetchStats = async () => {
    try {
      const res = await API.get(`enroll/get_enrolled.php?user_id=${user_id}`);
      const enrolled = res.data.length;
      const completed = res.data.filter(c => Number(c.completed) === 1).length;

      setStats({ enrolled, completed });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchStats();
  }, []);

  return (
    <div className="dash-container">

      <div className="dash-sidebar">
        <h2 className="dash-logo">EduShare</h2>

        <div className="dash-menu">
          <p onClick={() => navigate("/dashboard")}>All Courses</p>
          <p onClick={() => navigate("/enrolled")}>Enrolled</p>
          <p onClick={() => navigate("/completed")}>Completed</p>
        </div>

        <div
          className="dash-profile-link"
          onClick={() => navigate("/profile")}
        >
          <FaUserCircle className="dash-profile-icon" />
          <span>Profile</span>
        </div>
      </div>

      <div className="dash-main">

        <div className="dash-topbar">
          <h2 className="dash-title">My Profile</h2>

        </div>
        
        <div className="profile-wrapper">
          
          <div className="profile-left glass">
            
            <div className="profile-banner"></div>

            <img
              src={
                user.profile_image
                  ? `http://localhost/edushare/backend/${user.profile_image}`
                  : "https://via.placeholder.com/150"
              }
              alt="profile"
              className="profile-image"
            />

            <h2 className="profile-name">{user.name || "User Name"}</h2>
            <p className="profile-email">{user.email || "user@email.com"}</p>

          </div>
          
          <div className="profile-right">
            
            <div className="profile-stats">
              <div className="stat-card">
                <h3>{stats.enrolled}</h3>
                <p>Enrolled</p>
              </div>

              <div className="stat-card">
                <h3>{stats.completed}</h3>
                <p>Completed</p>
              </div>

              <div className="stat-card">
                <h3>
                  {stats.enrolled === 0
                    ? 0
                    : Math.round((stats.completed / stats.enrolled) * 100)}%
                </h3>
                <p>Progress</p>
              </div>
            </div>
            
            <div className="profile-actions-grid">

              <div onClick={() => navigate("/edit-profile")} className="action-tile">
                <span>Edit Profile</span>
              </div>

              <div onClick={() => navigate("/create-course")} className="action-tile">
                <span>Create Course</span>
              </div>

              <div onClick={() => navigate("/my-courses")} className="action-tile">
                <span>My Courses</span>
              </div>

              <div
                onClick={() => {
                  localStorage.removeItem("user_id");
                  navigate("/");
                }}
                className="action-tile logout-tile"
              >
                <span>Logout</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;