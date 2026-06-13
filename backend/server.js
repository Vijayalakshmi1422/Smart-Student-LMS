const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const jobRoutes = require("./routes/jobRoutes");
dotenv.config();

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Student LMS API Running...");
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Course Routes
app.use("/api/courses", courseRoutes);
// Enrollment Routes
app.use("/api/enrollments", enrollmentRoutes);
const PORT = process.env.PORT || 5000;
//assignment routes
app.use("/api/assignments", assignmentRoutes);
//job routes
app.use("/api/jobs", jobRoutes);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});