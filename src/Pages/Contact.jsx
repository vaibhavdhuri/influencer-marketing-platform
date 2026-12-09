import React, { useState } from "react";
import axios from "axios";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      await axios.post("http://https://influencer-connect-api.onrender.com/api/contact", formData);
      setStatus("✅ Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus("❌ Failed to send message. Try again later.");
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <h2>Contact Us</h2>
        <p>We’d love to hear from you! Fill out the form below to reach out.</p>

        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>

        {status && <p className="status">{status}</p>}

        {/* Contact Details Section */}
        <div className="contact-details">
          <h3>Get in Touch</h3>
          <div className="contact-info">
            <div>
              <i className="fas fa-envelope"></i>
              <p>support@influencerconnect.com</p>
            </div>
            <div>
              <i className="fas fa-phone"></i>
              <p>+91 98765 43210</p>
            </div>
            <div>
              <i className="fas fa-map-marker-alt"></i>
              <p>Mumbai, India</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
