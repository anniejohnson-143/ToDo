// emailService.js
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail", // You can change if using other SMTP
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Send verification email
 * @param {string} to - Recipient email
 * @param {string} token - Verification token
 */
const sendVerificationEmail = async (to, token) => {
  try {
    // SERVER_URL should be your backend URL (ngrok or localhost:5000)
    const verificationUrl = `${process.env.SERVER_URL}/api/auth/verify-email?token=${token}`;

    const mailOptions = {
      from: `"TickItOff" <${process.env.EMAIL_USER}>`,
      to,
      subject: "Verify Your Email",
      html: `
        <h2>Welcome to TickItOff!</h2>
        <p>Please verify your email address by clicking the button below:</p>
        <a href="${verificationUrl}" target="_blank" 
           style="background:#4CAF50;color:#fff;padding:10px 15px;text-decoration:none;border-radius:5px;">
           Verify Email
        </a>
        <p>If the button doesn't work, copy and paste this URL into your browser:</p>
        <p>${verificationUrl}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Verification email sent to ${to}`);
  } catch (error) {
    console.error("❌ Error sending verification email:", error);
    throw error;
  }
};

module.exports = { sendVerificationEmail };
