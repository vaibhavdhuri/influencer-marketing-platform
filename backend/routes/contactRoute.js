// backend/routes/contactRoute.js
import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    // Gmail transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // your gmail
        pass: process.env.EMAIL_PASS, // your app password
      },
    });

    // HTML email body (looks professional)
    const htmlContent = `
      <h2>New Contact Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
      <hr />
      <small>This email was sent via the Influencer Connect contact form.</small>
    `;

    // Send email
    await transporter.sendMail({
      from: `"${name}" <${email}>`,
      to: process.env.EMAIL_USER,
      subject: `📩 New Message from ${name}`,
      text: message,
      html: htmlContent,
    });

    res.status(200).json({ message: "✅ Message sent successfully!" });
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
    res.status(500).json({ message: "Error sending message", error: error.message });
  }
});

export default router;
