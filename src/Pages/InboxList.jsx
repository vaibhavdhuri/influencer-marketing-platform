import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./InboxList.css";

const InboxList = () => {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Fetch all users except the logged-in one
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://https://influencer-connect-api.onrender.com/api/auth/all-users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const otherUsers = res.data.filter((u) => u._id !== user.id);
        setUsers(otherUsers);
      } catch (err) {
        console.error("❌ Error fetching users:", err.response?.data || err);
      }
    };
    fetchUsers();
  }, []);

  // ✅ Open chat when user clicks someone
  const openChat = (id) => {
    navigate(`/messages?receiver=${id}`);
  };

  return (
    <div className="inbox-page">
      <h2>💌 Inbox</h2>
      <p>Select someone to start chatting.</p>
      <div className="user-list">
        {users.map((u) => (
          <div
            key={u._id}
            className="user-item"
            onClick={() => openChat(u._id)}
          >
            <span className="user-name">{u.name}</span>
            <span className="user-role">{u.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InboxList;
