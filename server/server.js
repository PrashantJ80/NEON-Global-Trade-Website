require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Enquiry = require("./models/Enquiry");

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.CLIENT_URL,
    ].filter(Boolean),
  })
);

// Home route
app.get("/", (req, res) => {
  res.send("NEON Global Trade Backend is running!");
});

// Submit enquiry
app.post("/api/enquiries", async (req, res) => {
  try {
    const { name, email, enquiryType, message } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof enquiryType !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !message.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid details.",
      });
    }

    const enquiry = await Enquiry.create({
      name: name.trim(),
      email: email.trim(),
      enquiryType: enquiryType.trim(),
      message: message.trim(),
    });

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully!",
      data: enquiry,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server error. Please try again.",
    });
  }
});

// Database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((error) => {
    console.error("MongoDB error:", error.message);
    process.exit(1);
  });