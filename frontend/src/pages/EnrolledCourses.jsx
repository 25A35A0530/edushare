import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "../styles/EnrolledCourses.css";
import "../styles/Dashboard.css";

function EnrolledCourses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const user_id = localStorage.getItem("user_id");

  useEffect(() => {
    fetchEnrolled();
  }, []);

  const fetchEnrolled = async () => {
    const res = await API.get(`enroll/get_enrolled.php?user_id=${user_id}`);
    setCourses(res.data);
  };

  return (
    <div className="dash-container">
      
      <div className="dash-sidebar">
        <h2 className="dash-logo">EduShare</h2>

        <div className="dash-menu">
          <p onClick={() => navigate("/dashboard")}>All Courses</p>
          <p className="active">Enrolled</p>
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
          <h2 className="dash-title">Enrolled Courses</h2>

        </div>

        <div className="dash-cards">
          {courses.length === 0 ? (
            <p>No enrolled courses</p>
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
                  
                  <p>Progress: {course.progress}%</p>
                  
                  {Number(course.completed) === 1 ? (
                    <span className="status-complete">✔ Completed</span>
                  ) : (
                    <span className="status-progress">⏳ In Progress</span>
                  )}

                  <button onClick={() => navigate(`/course/${course.id}`)}>
                    Start Learning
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

export default EnrolledCourses;