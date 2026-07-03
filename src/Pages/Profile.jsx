import React, { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // get user data from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "100px",
          color: "white",
          backgroundColor: "#3c0063",
          minHeight: "100vh",
        }}
      >
        <h2>Loading user profile...</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        textAlign: "center",
        padding: "50px",
        color: "white",
        backgroundColor: "#3c0063",
        minHeight: "100vh",
      }}
    >
      <h1>👤 My Profile</h1>
      <div
        style={{
          backgroundColor: "white",
          color: "#3c0063",
          borderRadius: "10px",
          display: "inline-block",
          padding: "30px 50px",
          marginTop: "30px",
          textAlign: "left",
        }}
      >
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role.toUpperCase()}</p>
        <p><strong>User ID:</strong> {user.id}</p>
      </div>
    </div>
  );
};

export default Profile;
