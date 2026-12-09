import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const VerifyOTP = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
   const navigate = useNavigate();
   
 const handleVerify = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await axios.post("http://https://influencer-connect-api.onrender.com/api/auth/verify-otp", {
      email,
      otp,
    });

    alert(res.data.message);

    // ✅ Redirect if user is verified or already verified
    if (res.data.message.includes("successfully") || res.data.message.includes("already verified")) {
      navigate("/login");
    }

  } catch (error) {
    alert(error.response?.data?.message || "Verification failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="signup-page">
      <div className="signup-container">
        <h2>Verify Your Email</h2>
        <form onSubmit={handleVerify}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyOTP;
