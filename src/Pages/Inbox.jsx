import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Inbox.css";

const Inbox = () => {
  const [chatUsers, setChatUsers] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchChatUsers = async () => {
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await axios.get(
          "http://https://influencer-connect-api.onrender.com/api/auth/all-users",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        // Remove current logged in user
        const filteredUsers = res.data.filter(
          (u) => u._id !== currentUser?.id
        );

        setChatUsers(filteredUsers);
      } catch (err) {
        console.error("❌ Error fetching chat list:", err);
      }
    };

    fetchChatUsers();
  }, [token, navigate, currentUser]);

  return (
    <div className="inbox-page">
      <h2>💬 Your Conversations</h2>

      {chatUsers.length > 0 ? (
        <div className="chat-list">
          {chatUsers.map((user) => (
            <div
              key={user._id}
              className="chat-card"
              onClick={() => navigate(`/messages?receiver=${user._id}`)}
            >
              <h3>{user.name}</h3>

              <span
                className={`role-badge ${
                  user.role === "brand" ? "brand" : "influencer"
                }`}
              >
                {user.role}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-message">No chats yet. Start messaging!</p>
      )}
    </div>
  );
};

export default Inbox;