import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./Messages.css";
import { io } from "socket.io-client";
import { useLocation } from "react-router-dom";

const socket = io("http://https://influencer-connect-api.onrender.com"); // ✅ connect to backend socket server

const Messages = ({ receiverId: propReceiverId }) => {
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");
  const [receiverId, setReceiverId] = useState(propReceiverId || "");
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const chatEndRef = useRef(null);
  const location = useLocation();

  // ✅ 1. Detect receiver from URL ?receiver=
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const receiverFromQuery = params.get("receiver");
    console.log("🔍 Receiver from query:", receiverFromQuery);
    if (receiverFromQuery) {
      setReceiverId(receiverFromQuery);
    }
  }, [location]);

  // 🧠 2. Fetch existing messages
  const fetchMessages = async () => {
    if (!receiverId) return;
    try {
      const res = await axios.get(
        `http://https://influencer-connect-api.onrender.com/api/messages/${receiverId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessages(res.data);
    } catch (err) {
      console.error("❌ Error fetching messages:", err.response?.data || err);
    }
  };

  // 💬 3. Send a message
  const sendMessage = async () => {
  if (!content.trim() || !receiverId) return;

  const roomId = [user.id, receiverId].sort().join("_");
  const messageData = {
    sender: user.id,
    receiver: receiverId,
    content,
    roomId,
    createdAt: new Date(),
  };

  try {
    await axios.post(
      "http://https://influencer-connect-api.onrender.com/api/messages",
      { receiver: receiverId, content },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    socket.emit("sendMessage", messageData);

    setContent(""); // only clear input
  } catch (err) {
    console.error("❌ Error sending message:", err.response?.data || err);
  }
};
  // ⚡ 4. Handle real-time messages via socket.io
  useEffect(() => {
    if (receiverId) {
      const roomId = [user.id, receiverId].sort().join("_");
      socket.emit("joinRoom", roomId);

      fetchMessages();

      socket.on("receiveMessage", (data) => {
        // only show messages relevant to this conversation
        if (
          data.sender === receiverId ||
          data.receiver === receiverId ||
          data.receiver?._id === receiverId
        ) {
          setMessages((prev) => [...prev, data]);
        }
      });

      return () => socket.off("receiveMessage");
    }
  }, [receiverId]);

  // 🔽 5. Scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="messages-page">
      <h2>📨 Messages</h2>

      {!receiverId && (
        <p className="note">
          Select a chat from your <b>Inbox</b> to start messaging.
        </p>
      )}

      <div className="chat-box">
        {messages.length > 0 ? (
          messages.map((msg, i) => {
            const isSender =
              msg.sender === user.id || msg.sender?._id === user.id;
            return (
              <div
                key={i}
                className={`message ${
                  isSender ? "message-sent" : "message-received"
                }`}
              >
                <div className="bubble">{msg.content}</div>
                <div className="message-time">
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            );
          })
        ) : (
          <p className="empty-chat">
            {receiverId
              ? "No messages yet. Start the conversation!"
              : "Please choose a chat."}
          </p>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* ✅ Show input + button only when a receiver is selected */}
      {receiverId && (
        <div className="send-box">
          <input
            type="text"
            placeholder="Type your message..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      )}
    </div>
  );
};

export default Messages;
