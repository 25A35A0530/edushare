import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/CreateCourse.css";

function CreateCourse() {

  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState("");
  const [image, setImage] = useState(null);
  const [videos, setVideos] = useState([""]);
  const [popup, setPopup] = useState({ show: false, message: "", type: "" });

  const addVideoField = () => {
    setVideos([...videos, ""]);
  };

  const handleVideoChange = (index, value) => {
    const updated = [...videos];
    updated[index] = value;
    setVideos(updated);
  };

  const handleCreate = async () => {
    const user_id = localStorage.getItem("user_id");

    const formData = new FormData();
    formData.append("user_id", user_id);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("content", content);
    formData.append("notes", notes);
    formData.append("image", image);
    formData.append("videos", JSON.stringify(videos));

    if (!title || !description) {
      setPopup({ show: true, message: "Title & Description required", type: "error" });
      return;
    }

    try {
      const res = await API.post("courses/create_course.php", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setPopup({ show: true, message: res.data.message, type: "success" });

      navigate("/dashboard");

    } catch (err) {
      setPopup({ show: true, message: "Error creating course", type: "error" });
    }
  };

  return (
    <div className="createcourse-container">

      <div className="createcourse-header">
        <h1>Create Your Course</h1>
        <p>Share your knowledge with the world </p>
      </div>

      <div className="createcourse-wrapper">

        <div className="createcourse-left">

          <h3>Course Details</h3>

          <input
            placeholder="Course Title"
            onChange={e => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Course Description"
            onChange={e => setDescription(e.target.value)}
          />

          <textarea
            placeholder="Course Content"
            onChange={e => setContent(e.target.value)}
          />

          <input
            placeholder="Notes Link"
            onChange={e => setNotes(e.target.value)}
          />

        </div>

        <div className="createcourse-right">

          <h3>Media & Videos</h3>

          <div className="createcourse-upload">
            <label>Upload Thumbnail</label>
            <input type="file" onChange={(e) => setImage(e.target.files[0])} />
          </div>

          <div className="createcourse-videos">

            {videos.map((vid, index) => (
              <input
                key={index}
                placeholder={`Video Link ${index + 1}`}
                value={vid}
                onChange={(e) =>
                  handleVideoChange(index, e.target.value)
                }
              />
            ))}

            <button
              className="add-video-btn"
              onClick={addVideoField}
            >
              ➕ Add Video
            </button>

          </div>

        </div>

      </div>

      <div className="createcourse-submit">
        <button onClick={handleCreate}>
          Create Course
        </button>
      </div>

      {popup.show && (
        <div className="createcourse-popup-overlay">
          <div className={`createcourse-popup ${popup.type}`}>
            <p>{popup.message}</p>
            <button onClick={() => setPopup({ ...popup, show: false })}>
              OK
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default CreateCourse;