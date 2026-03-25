import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "../styles/Dashboard.css";

function CompletedCourses() {
  const [courses, setCourses] = useState([]);
  const user_id = localStorage.getItem("user_id");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCompleted();
  }, []);

  const fetchCompleted = async () => {
    const res = await API.get(`enroll/get_enrolled.php?user_id=${user_id}`);
    const completedCourses = res.data.filter(
      (c) => Number(c.completed) === 1
    );
    setCourses(completedCourses);
  };

  return (
    <div className="dash-container">

      <div className="dash-sidebar">
        <h2 className="dash-logo">EduShare</h2>

        <div className="dash-menu">
          <p onClick={() => navigate("/dashboard")}>All Courses</p>
          <p onClick={() => navigate("/enrolled")}>Enrolled</p>
          <p style={{ background: "rgba(255,255,255,0.2)" }}>
            Completed
          </p>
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
          <h2 className="dash-title">Completed Courses</h2>

        </div>

        <div className="dash-cards">
          {courses.length === 0 ? (
            <p>No completed courses</p>
          ) : (
            courses.map((course) => (
              <div className="dash-card" key={course.id}>

                {course.image ? (
                  <img
                    src={course.image}
                    alt="course"
                    className="dash-card-image"
                  />
                ) : (
                  <div className="dash-card-placeholder">
                    No Image
                  </div>
                )}

                <div className="dash-card-body">
                  <h3>{course.title}</h3>

                  <span style={{ color: "#1cc88a", fontWeight: "bold" }}>
                    ✔ Completed
                  </span> <br></br>

                  <button
                    onClick={() => navigate(`/course/${course.id}`)}
                  >
                    View Course
                  </button>
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default CompletedCourses;