import { Link, useNavigate } from "react-router-dom";
import "./Header.css";

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")); // ✅ Get current user

  // 🧠 Handle logout cleanly
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="logo">
        <h2>Influencer Connect</h2>
      </div>

      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/inbox">Inbox</Link>

        {/* ✅ Show only if Brand is logged in */}
        {user?.role === "brand" && (
          <>
            <Link to="/brand-profile">Brand Profile</Link>
            <Link to="/brand-campaigns">My Campaigns</Link>
          </>
        )}

        {/* ✅ Show only if Influencer is logged in */}
        {user?.role === "influencer" && (
          <Link to="/influencer-profile">Influencer Profile</Link>
        )}

        {/* 🟢 If user not logged in → show Login + Sign Up */}
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup" className="signup-btn">
              Sign Up
            </Link>
          </>
        )}

        {/* 🔴 If user logged in → show Logout */}
        {user && (
          <button onClick={handleLogout} className="logout-btn-nav">
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}

export default Header;
