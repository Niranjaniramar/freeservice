const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email } = req.body;

  // ✅ Basic validation
  if (!email) {
    return res.status(400).json({ message: "Email required" });
  }

  try {
    // ✅ Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ✅ Send email
    await transporter.sendMail({
      from: `"SevaSphere" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Welcome to SevaSphere 🌍",
      html: `
        <h2>Hello ${name || "User"},</h2>
        <p>✅ You have successfully registered on <b>SevaSphere</b>.</p>
        <p>Thank you for joining us to serve humanity 💙</p>
      `,
    });

    // ✅ Success response
    return res.status(200).json({
      success: true,
      message: "Email sent successfully",
    });

  } catch (error) {
    // 🔴 DETAILED ERROR LOG (VERY IMPORTANT)
    console.error("❌ Email sending failed:");
    console.error(error.message);

    // 🔴 Send clean error to frontend
    return res.status(500).json({
      success: false,
      message: "Failed to send confirmation email",
      error: error.message, // helps debugging in Thunder Client
    });
  }
});

module.exports = router;
