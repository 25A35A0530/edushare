import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/MyCourses.css";

function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [popup, setPopup] = useState(null);
  const navigate = useNavigate();
  const user_id = localStorage.getItem("user_id");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await API.get(
        `courses/get_my_courses.php?user_id=${user_id}`
      );
      setCourses(res.data);
    } catch (err) {
      console.log(err);
      showPopup("error", "Failed to fetch courses");
    }
  };

  const showPopup = (type, message) => {
    setPopup({ type, message });
    setTimeout(() => setPopup(null), 3000);
  };

  const handleDeleteClick = async (course) => {

    const confirmDelete = window.confirm(`Delete "${course.title}"?`);
    if (!confirmDelete) return;

    try {
      const res = await API.post("courses/delete_course.php", {
        course_id: course.id,
        user_id,
      });

      if (res.data.status === "success") {
        showPopup("success", res.data.message);
        fetchCourses();
      } else {
        showPopup("error", res.data.message);
      }
    } catch (err) {
      showPopup("error", "Error deleting course");
    }
  };

  return (
    <div className="mycourses-container">

      <div className="mycourses-topbar">
        <button
          className="back-btn icon-btn"
          title="Back"
          onClick={() => navigate("/profile")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <h2>Courses Created By You</h2>
      </div>

      <div className="mycourses-hero">
        <h1>Build • Manage • Grow</h1>
        <p>Your learning content hub</p>
      </div>

      <div className="mycourses-grid">
        {courses.length === 0 ? (
          <div className="mycourses-empty">
            <h3>No Courses Yet </h3>
            <p>Start creating your first course!</p>
          </div>
        ) : (
          courses.map((course) => (
            <div className="mycourses-card" key={course.id}>
              {course.image ? (
                <img
                  src={course.image}
                  alt="course"
                  className="mycourses-image"
                />
              ) : (
                <div className="mycourses-placeholder">📚</div>
              )}

              <div className="mycourses-overlay">
                <h3>{course.title}</h3>
                <p>{course.description}</p>

                <div className="mycourses-actions">
                  <button
                    className="quiz-btn"
                    onClick={() => navigate(`/add-quiz/${course.id}`)}
                  >
                    Add Quiz
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteClick(course)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {popup && (
        <div className={`mycourse-popup mycourse-popup-${popup.type}`}>
          {popup.message}
          <span
            className="mycourse-popup-close"
            onClick={() => setPopup(null)}
          >
            ×
          </span>
        </div>
      )}
    </div>
  );
}

export default MyCourses;