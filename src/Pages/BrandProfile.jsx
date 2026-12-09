import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

function BrandProfile() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;
    axios
      .get("http://https://influencer-connect-api.onrender.com/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser(res.data);
        setFormData({ name: res.data.name, email: res.data.email });
      })
      .catch((err) => console.error("Profile fetch error:", err));
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const res = await axios.put(
        "http://https://influencer-connect-api.onrender.com/api/auth/profile",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("✅ Profile updated successfully!");
      setUser(res.data.user);
      setEditMode(false);
    } catch (err) {
      console.error("Update error:", err);
      alert("Error updating profile.");
    }
  };

  if (!user)
    return <p style={{ textAlign: "center", color: "white" }}>Loading profile...</p>;

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>Brand Profile</h1>

        {editMode ? (
          <>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <button className="save-btn" onClick={handleUpdate}>
              Save Changes
            </button>
            <button className="cancel-btn" onClick={() => setEditMode(false)}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Joined:</strong> {new Date(user.createdAt).toDateString()}</p>

            <button className="edit-btn" onClick={() => setEditMode(true)}>
               Edit Profile
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default BrandProfile;
