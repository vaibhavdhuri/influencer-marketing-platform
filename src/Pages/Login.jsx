import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // or reuse Signup.css if similar

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await axios.post("http://https://influencer-connect-api.onrender.com/api/auth/login", {
      email,
      password,
    });

   alert(res.data.message || "Login successful!");

// ✅ Check and save user data
if (res.data.user) {
  localStorage.setItem("user", JSON.stringify(res.data.user));
  console.log("✅ Saved user data:", res.data.user);
} else {
  console.warn("⚠️ No user object found in response!");
}

localStorage.setItem("token", res.data.token);

// ✅ Redirect to dashboard
navigate("/dashboard");


  } catch (error) {
    alert(error.response?.data?.message || "Login failed. Please try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="signup-page">
      <div className="signup-container">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Logging In..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
