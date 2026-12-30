// Contact-form backend using Express + Nodemailer.
// Configure Gmail SMTP credentials in .env before starting the server.
require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(__dirname));

const emailUser = process.env.EMAIL_USER;
const emailPass = process.env.EMAIL_APP_PASSWORD;
const ownerEmail = process.env.OWNER_EMAIL || emailUser;

let transporter = null;
if (emailUser && emailPass) {
  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: emailUser, pass: emailPass }
  });
}

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Please fill in all fields." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: "Please enter a valid email address." });
    }
    if (!transporter || !ownerEmail) {
      return res.status(503).json({
        success: false,
        message: "Email service is not configured yet. Please add the Gmail settings to the .env file."
      });
    }

    await transporter.sendMail({
      from: `"Karthick Portfolio" <${emailUser}>`,
      to: ownerEmail,
      replyTo: email,
      subject: `Portfolio message from ${name.trim()}`,
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
      html: `<h2>New portfolio message</h2>
        <p><b>Name:</b> ${escapeHtml(name)}</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        <p><b>Message:</b></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`
    });

    return res.json({ success: true, message: "Your message has been sent successfully. Thank you!" });
  } catch (error) {
    console.error("Contact email error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Sorry, the message could not be sent. Please try again later."
    });
  }
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

app.listen(PORT, () => {
  console.log(`Portfolio running at http://localhost:${PORT}`);
});
