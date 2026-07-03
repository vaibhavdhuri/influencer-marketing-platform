import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import heroImage from "../assets/freepik__2d-flat-illustration-of-a-social-media-influencer-__83752.png"; // ✅ add your own image in src/assets

const Home = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    localStorage.setItem("selectedRole", role);
    navigate("/signup");
  };

  return (
    <div className="home-page">
      <div className="home-hero">
        <div className="hero-text">
          <h1>
            Connect. Collaborate. <span>Create Impact.</span>
          </h1>
          <p>
            Influencer Connect helps <strong>brands</strong> and{" "}
            <strong>influencers</strong> team up for authentic marketing that
            drives real results.
          </p>

          <div className="role-buttons">
            <button
              className="role-btn influencer"
              onClick={() => handleRoleSelect("influencer")}
            >
              🎥 I’m an Influencer
            </button>
            <button
              className="role-btn brand"
              onClick={() => handleRoleSelect("brand")}
            >
              🏢 I’m a Brand
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImage} alt="Influencer and brand collaborating" />
        </div>
      </div>
    </div>
  );
};

export default Home;
