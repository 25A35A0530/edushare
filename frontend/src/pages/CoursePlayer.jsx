import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import API from "../services/api";
import "../styles/Dashboard.css";
import "../styles/CoursePlayer.css";

function CoursePlayer() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const user_id = localStorage.getItem("user_id");

  const [course, setCourse] = useState(null);
  const [currentVideo, setCurrentVideo] = useState(0);

  useEffect(() => {
    fetchCourse();
  }, []);

  const fetchCourse = async () => {
    try {
      const res = await API.get(`courses/start_course.php?course_id=${courseId}`);
      setCourse(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const markVideoComplete = async () => {
    await API.post("enroll/update_progress.php", {
      user_id,
      course_id: courseId,
      progress: 50
    });
  };

  if (!course) return <p>Loading...</p>;

  return (
    <div className="dash-container">

      <div className="dash-sidebar">
        <h2 className="dash-logo">EduShare</h2>

        <div className="dash-menu">
          <p onClick={() => navigate("/dashboard")}>All Courses</p>
          <p onClick={() => navigate("/enrolled")}> Enrolled</p>
          <p onClick={() => navigate("/completed")}> Completed</p>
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
          <h2 className="dash-title">{course.title}</h2>

        </div>

        <div className="course-player-container">
          
          <div className="course-top">
            
            <div className="course-video">
              {course.videos && course.videos.length > 0 ? (
                course.videos[currentVideo].includes("youtube") ? (
                  <iframe
                    key={currentVideo}
                    width="100%"
                    height="400"
                    src={course.videos[currentVideo].replace("watch?v=", "embed/")}
                    title="YouTube video"
                    frameBorder="0"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <video
                    key={currentVideo}
                    controls
                    onEnded={() => {
                      markVideoComplete();
                      if (currentVideo < course.videos.length - 1) {
                        setCurrentVideo(currentVideo + 1);
                      }
                    }}
                  >
                    <source src={course.videos[currentVideo]} type="video/mp4" />
                  </video>
                )
              ) : (
                <p>No video available</p>
              )}
            </div>
            
            <div className="course-playlist">
              <h3>Course Videos</h3>

              {course.videos.map((vid, index) => (
                <div
                  key={index}
                  className={`playlist-item ${currentVideo === index ? "active-video" : ""
                    }`}
                  onClick={() => setCurrentVideo(index)}
                >
                  ▶ Video {index + 1}
                </div>
              ))}
            </div>

          </div>
          
          <div className="course-pdf">
            <h3>Course Material</h3>

            {course.pdf_url ? (
              course.pdf_url.includes("http") ? (
                
                <div>
                  <p>Notes available:</p>
                  <a
                    href={course.pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="open-notes-btn"
                  >
                    Open Notes
                  </a>
                </div>
              ) : (
                
                <iframe
                  src={`http://localhost/edushare/backend/${course.pdf_url}`}
                  title="PDF"
                  width="100%"
                  height="500px"
                />
              )
            ) : (
              <p>No Notes Available</p>
            )}
          </div>
          
          <button
            className="course-quiz-btn"
            onClick={() => navigate(`/quiz/${courseId}`)}
          >
            Start Quiz
          </button>

        </div>
      </div>
    </div>
  );
}

export default CoursePlayer;