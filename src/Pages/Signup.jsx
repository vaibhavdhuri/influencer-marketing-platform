import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [strength, setStrength] = useState("");
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("influencer");

  const navigate = useNavigate();

  useEffect(() => {
    const storedRole = localStorage.getItem("selectedRole");
    if (storedRole) setRole(storedRole);
  }, []);

  /* ================= PASSWORD VALIDATION ================= */

  const checkStrength = (value) => {
    setPassword(value);

    const strongRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (value.length < 6) {
      setStrength("Weak");
      setPasswordError("Too short");
    } else if (!strongRegex.test(value)) {
      setStrength("Medium");
      setPasswordError(
        "Include uppercase, lowercase, number & symbol"
      );
    } else {
      setStrength("Strong");
      setPasswordError("");
    }
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (passwordError || strength !== "Strong") {
      alert("Please choose a strong password");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://https://influencer-connect-api.onrender.com/api/auth/signup",
        {
          name,
          email,
          password,
          role,
        }
      );

      alert(res.data.message || "Signup successful!");
      navigate("/verify-otp");

      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <h2>
          Sign Up as {role.charAt(0).toUpperCase() + role.slice(1)}
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* ✅ PASSWORD INPUT */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => checkStrength(e.target.value)}
            required
          />

          {/* Strength indicator */}
          {strength && (
            <p className={`strength ${strength.toLowerCase()}`}>
              Strength: {strength}
            </p>
          )}

          {/* Error message */}
          {passwordError && (
            <p className="password-error">{passwordError}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
