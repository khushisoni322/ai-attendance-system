require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Mongo Error:", err.message));

// Test route
app.get("/", (req, res) => {
  res.send("Backend Running ✅");
});

// Attendance model
const Attendance = mongoose.model(
  "Attendance",
  new mongoose.Schema({
    studentName: String,
    studentId: String,
    timestamp: { type: Date, default: Date.now },
  })
);

// API route
app.post("/api/mark-attendance", async (req, res) => {
  try {
    const { studentName, studentId } = req.body;

    const record = new Attendance({ studentName, studentId });
    await record.save();

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// IMPORTANT FIX: bind to 127.0.0.1
app.listen(7000, "127.0.0.1", () => {
  console.log("🚀 Server running on http://127.0.0.1:7000");
});