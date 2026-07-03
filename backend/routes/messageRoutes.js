import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import Message from "../models/Message.js";
import User from "../models/User.js"; // ✅ Added import

const router = express.Router();

// 📩 Send a message
router.post("/", verifyToken, async (req, res) => {
  try {
    const { receiver, content } = req.body;

    if (!receiver || !content)
      return res.status(400).json({ message: "Missing fields" });

    const newMessage = new Message({
      sender: req.user.id,
      receiver,
      content,
    });

    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (err) {
    console.error("❌ Error sending message:", err);
    res.status(500).json({ message: "Server error sending message" });
  }
});

// 💬 Get all messages between two users
router.get("/:receiverId", verifyToken, async (req, res) => {
  try {
    const { receiverId } = req.params;

    const messages = await Message.find({
      $or: [
        { sender: req.user.id, receiver: receiverId },
        { sender: receiverId, receiver: req.user.id },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    console.error("❌ Error fetching messages:", err);
    res.status(500).json({ message: "Server error fetching messages" });
  }
});

// 📜 Get chat list (all users)
router.get("/chat-list", verifyToken, async (req, res) => {
  try {
    const users = await User.find({}, "_id name email role");
    res.json(users);
  } catch (err) {
    console.error("❌ Error fetching chat list:", err);
    res.status(500).json({ message: "Error fetching chat list", error: err.message });
  }
});

// 🆕 Save notification when campaign status changes
router.post("/notify", verifyToken, async (req, res) => {
  try {
    const { receiver, content } = req.body;

    const message = new Message({
      sender: req.user.id,
      receiver,
      content,
    });

    await message.save();
    res.status(201).json({ message: "Notification sent successfully!" });
  } catch (err) {
    console.error("❌ Error sending notification:", err);
    res.status(500).json({ message: "Server error sending notification" });
  }
});

export default router;
