import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("user");

      if (!savedUser) {
        navigate("/login");
        return;
      }

      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      console.log("✅ User loaded from localStorage:", parsedUser);
    } catch (err) {
      console.error("❌ Error parsing user data:", err);
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const goToProfile = () => {
    if (user?.role === "brand") {
      navigate("/brand-profile");
    } else if (user?.role === "influencer") {
      navigate("/influencer-profile");
    }
  };

  if (!user) {
    return <p className="loading">Loading your dashboard...</p>;
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <h1>Welcome {user.name} 👋</h1>
        <p className="subtext">Role: {user.role?.toUpperCase()}</p>

        {/* ================= INFLUENCER DASHBOARD ================= */}
        {user.role === "influencer" && (
          <>
            <p className="highlight">
              🎥 Influencer Mode: Collaborate with amazing brands!
            </p>

            <div className="dashboard-cards">

              <div className="card" onClick={goToProfile}>
                <h2>My Profile</h2>
                <p>View and update your portfolio</p>
              </div>

              <div className="card" onClick={() => navigate("/campaigns")}>
                <h2>Campaigns</h2>
                <p>Find and join exciting brand collaborations</p>
              </div>

              {/* ⭐ NEW CARD */}
              <div
                className="card"
                onClick={() => navigate("/applied-campaigns")}
              >
                <h2>Applied Campaigns</h2>
                <p>View campaigns you have applied to</p>
              </div>

              <div className="card" onClick={() => navigate("/inbox")}>
                <h2>Inbox</h2>
                <p>Chat directly with brands</p>
              </div>

            </div>
          </>
        )}

        {/* ================= BRAND DASHBOARD ================= */}
        {user.role === "brand" && (
          <>
            <p className="highlight">
              🏢 Brand Mode: Connect with top influencers to grow your reach!
            </p>

            <div className="dashboard-cards">

              <div className="card" onClick={goToProfile}>
                <h2>Brand Profile</h2>
                <p>Edit your company details</p>
              </div>

              <div className="card" onClick={() => navigate("/campaigns")}>
                <h2>Manage Campaigns</h2>
                <p>Create and track influencer campaigns</p>
              </div>

              <div className="card" onClick={() => navigate("/inbox")}>
                <h2>Inbox</h2>
                <p>Communicate with influencers</p>
              </div>

            </div>
          </>
        )}

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;