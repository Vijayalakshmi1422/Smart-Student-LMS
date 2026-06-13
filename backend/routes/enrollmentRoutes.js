const express = require("express");
const Enrollment = require("../models/Enrollment");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const enrollment = await Enrollment.create(req.body);

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("studentId")
      .populate("courseId");

    res.status(200).json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;