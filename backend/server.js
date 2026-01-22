
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const reservationRoutes = require("./routes/reservationRoutes");
const chatbotRoutes = require("./routes/chatbot");

app.use("/api/reservations", reservationRoutes);
app.use("/api/chatbot", chatbotRoutes);

// Setup Gmail transporter
let transporter;

// Try Gmail first, if fails use Ethereal (test email)
const setupEmailTransporter = async () => {
  try {
    // Try Gmail
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    await transporter.verify();
    console.log("✅ Gmail email service ready!");
  } catch (error) {
    console.log("⚠️ Gmail failed, using Ethereal test email instead...");
    console.log("Gmail error:", error.message);
    
    // Fallback to Ethereal (test email)
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    
    console.log("✅ Ethereal test email ready!");
    console.log("📧 View emails at: https://ethereal.email");
  }
};

// Initialize email on startup
setupEmailTransporter();

// Login Route - Sends real email
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // DEBUG: Check what we received
  console.log("=== LOGIN ATTEMPT ===");
  console.log("Received email:", email);
  console.log("Received password:", password);
  console.log("Expected email:", process.env.GMAIL_USER);
  console.log("Expected password:", process.env.GMAIL_PASS);
  console.log("Email match:", email === process.env.GMAIL_USER);
  console.log("Password match:", password === process.env.GMAIL_PASS);
  console.log("===================");

  // Basic validation
  if (!email || !password) {
    console.log("❌ Missing fields");
    return res.status(400).json({ message: "Email and password required" });
  }

  // Check if email and password match .env credentials
  if (email !== process.env.GMAIL_USER || password !== process.env.GMAIL_PASS) {
    console.log("❌ Invalid email or password!");
    return res.status(401).json({ message: "Invalid credentials" });
  }

  console.log("✅ Credentials correct! Login successful.");

  // TEMPORARY: Skip email for now, just return success
  res.json({ 
    message: "Login successful! (Email feature temporarily disabled)",
    success: true 
  });

  // Send emails in background (won't block response)
  setTimeout(async () => {
    try {
      // Send email to YOUR account about the login
      const info1 = await transporter.sendMail({
        from: `"PIA Login Alert" <${process.env.GMAIL_USER}>`,
        to: process.env.GMAIL_USER,
        subject: "🔔 New Login Alert - PIA System",
        text: `Login Notification: ${email} logged in at ${new Date().toLocaleString()}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #e8f5e9;">
            <div style="background-color: #ffffff; padding: 30px; border-radius: 10px; max-width: 600px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
              <h2 style="color: #2e7d32; margin-top: 0;">🔐 Login Notification</h2>
              <p style="font-size: 16px; color: #333333;">A new login has occurred on your PIA system:</p>
              
              <div style="background-color: #f1f8e9; padding: 20px; border-left: 5px solid #4CAF50; margin: 20px 0; border-radius: 5px;">
                <p style="margin: 5px 0; color: #333333;"><strong style="color: #2e7d32;">Email:</strong> ${email}</p>
                <p style="margin: 5px 0; color: #333333;"><strong style="color: #2e7d32;">Time:</strong> ${new Date().toLocaleString()}</p>
                <p style="margin: 5px 0; color: #333333;"><strong style="color: #2e7d32;">Date:</strong> ${new Date().toDateString()}</p>
              </div>
              
              <p style="color: #666666; font-size: 14px;">If this wasn't you, please secure your account immediately.</p>
              <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
              <p style="color: #2e7d32; font-weight: bold; margin-bottom: 0;">✈️ Pakistan International Airlines</p>
              <p style="color: #999999; font-size: 12px; margin-top: 5px;">Reservation System</p>
            </div>
          </div>
        `,
      });

      console.log("✅ Background: Email 1 sent to admin");
      if (nodemailer.getTestMessageUrl(info1)) {
        console.log("Preview URL:", nodemailer.getTestMessageUrl(info1));
      }

      // Also send confirmation email to the user who logged in
      const info2 = await transporter.sendMail({
        from: `"PIA - Pakistan International Airlines" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: "✅ Login Successful - PIA",
        text: `Hello, you have successfully logged in to PIA Reservation System at ${new Date().toLocaleString()}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #e3f2fd;">
            <div style="background-color: #ffffff; padding: 30px; border-radius: 10px; max-width: 600px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
              <h2 style="color: #1976d2; margin-top: 0;">✅ Login Successful</h2>
              <p style="color: #333333; font-size: 16px;">Hello,</p>
              <p style="color: #333333; font-size: 16px;">You have successfully logged in to <strong>PIA Reservation System</strong>.</p>
              
              <div style="background-color: #e8f5e9; padding: 20px; border-left: 5px solid #4CAF50; margin: 20px 0; border-radius: 5px;">
                <p style="margin: 5px 0; color: #333333;"><strong style="color: #1976d2;">Login Time:</strong> ${new Date().toLocaleString()}</p>
                <p style="margin: 5px 0; color: #333333;"><strong style="color: #1976d2;">Account:</strong> ${email}</p>
              </div>
              
              <div style="background-color: #fff3e0; padding: 15px; border-radius: 5px; margin: 20px 0;">
                <p style="color: #e65100; margin: 0; font-size: 14px;">⚠️ If this wasn't you, please contact support immediately.</p>
              </div>
              
              <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
              <p style="color: #1976d2; font-weight: bold; margin-bottom: 0;">✈️ Pakistan International Airlines</p>
              <p style="color: #999999; font-size: 12px; margin-top: 5px;">Online Reservation System</p>
            </div>
          </div>
        `,
      });

      console.log("✅ Background: Email 2 sent to user");
      if (nodemailer.getTestMessageUrl(info2)) {
        console.log("Preview URL:", nodemailer.getTestMessageUrl(info2));
      }

    } catch (err) {
      console.error("❌ Background email error:");
      console.error("Error message:", err.message);
      console.error("Error code:", err.code);
    }
  }, 100);
});

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/onlineReservation";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Login endpoint: http://localhost:${PORT}/login`);
});