import React from "react";
import { useNavigate } from "react-router-dom";
import "./About.css";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      <div className="about-wrapper">

        {/* 🌟 Hero Banner */}
        <section className="about-hero-banner">
          <h1>About Influencer Connect</h1>
          <p>
            Empowering collaborations between creators and brands worldwide.
          </p>
        </section>

        {/* 💡 About Platform */}
        <section className="about-intro">
          <h2>Who We Are</h2>
          <p>
            Influencer Connect bridges the gap between
            <strong> content creators</strong> and <strong>brands</strong>.
            Our mission is to make collaborations simple, transparent, and
            impactful — helping both influencers and businesses grow together.
          </p>
        </section>

        {/* 🔥 Features */}
        <section className="about-features">
          <div className="feature-card">
            <h3>For Influencers</h3>
            <p>
              Showcase your profile, connect with top brands, and grow your reach
              through verified partnerships that value creativity.
            </p>
          </div>

          <div className="feature-card">
            <h3>For Brands</h3>
            <p>
              Discover authentic creators, manage campaigns, and track results —
              all from one transparent dashboard.
            </p>
          </div>
        </section>

        {/* 🚀 Our Story */}
        <section className="about-story">
          <h2>Our Story</h2>
          <p>
            Influencer Connect began with a simple vision — to make influencer
            marketing more accessible and authentic. What started as an idea
            between two passionate creators has evolved into a growing platform
            connecting thousands of brands and influencers around the globe.
          </p>
        </section>

        {/* ✨ Join Us CTA */}
        <section className="about-cta">
          <h2>Ready to Collaborate?</h2>
          <p>
            Join Influencer Connect today and be part of a growing network of
            creators and brands shaping the future of digital influence.
          </p>
          <button onClick={() => navigate("/signup")}>
            Join Now
          </button>
        </section>

      </div>
    </div>
  );
};

export default About;
