import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "../styles/Dashboard.css";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const res = await API.get("courses/get_courses.php");
    setCourses(res.data);
  };

  const handleEnroll = async (courseId) => {
    const user_id = localStorage.getItem("user_id");

    const res = await API.post("enroll/enroll.php", {
      user_id,
      course_id: courseId
    });

    setPopupMessage(res.data.message);
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 2000);
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dash-container">

      <div className="dash-sidebar">

        <h2 className="dash-logo">EduShare</h2>

        <div className="dash-menu">
          <p onClick={() => navigate("/dashboard")}> All Courses</p>
          <p onClick={() => navigate("/enrolled")}>Enrolled</p>
          <p onClick={() => navigate("/completed")}>Completed</p>
        </div>

        <div className="dash-profile-link" onClick={() => navigate("/profile")}>
          <FaUserCircle className="dash-profile-icon" />
          <span>Profile</span>
        </div>

      </div>
      
      <div className="dash-main">
        
        <div className="dash-topbar">
          <input
            type="text"
            placeholder="Search courses..."
            className="dash-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <h2 className="dash-title">Explore Courses</h2>
        
        <div className="dash-cards">
          {filteredCourses.length === 0 ? (
            <p>No courses available</p>
          ) : (
            filteredCourses.map((course) => (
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
                  <p>{course.description}</p>

                  <button onClick={() => handleEnroll(course.id)}>
                    Enroll
                  </button>
                </div>

              </div>
            ))
          )}
        </div>

      </div>
      {showPopup && (
        <div className="dash-popup-overlay">
          <div className="dash-popup-box">
            <p>{popupMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;