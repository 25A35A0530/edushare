import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/EditProfile.css";

function EditProfile() {

  const user_id = localStorage.getItem("user_id");
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await API.get(`auth/get_user.php?user_id=${user_id}`);

      setName(res.data.name || "");

      if (res.data.profile_image) {
        setPreview(`http://localhost/edushare/backend/${res.data.profile_image}`);
      }

    } catch (err) {
      console.log(err);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProfileImage(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append("user_id", user_id);
    formData.append("name", name);

    if (profileImage) {
      formData.append("profile_image", profileImage);
    }

    try {
      await API.post("auth/update_profile.php", formData);

      setShowPopup(true);

      setTimeout(() => {
        navigate("/profile");
      }, 2000);

    } catch (err) {
      console.log(err);
      alert("Error updating profile ❌");
    }
  };

  return (
    <div className="edit-container">

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            ✅ Profile Updated Successfully!
          </div>
        </div>
      )}

      <div className="edit-box">

        <h2>Edit Profile</h2>

        <img
          src={preview || "https://via.placeholder.com/120"}
          alt="profile"
          className="edit-image"
        />

        <input type="file" onChange={handleImageChange} />

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="edit-input"
        />

        <button className="save-btn" onClick={handleUpdate}>
          Update Profile
        </button>

      </div>
    </div>
  );
}

export default EditProfile;