const express = require("express");
const Assignment = require("../models/Assignment");

const router = express.Router();


// Create Assignment

router.post("/", async (req, res) => {
  try {
    const assignment = await Assignment.create(req.body);

    res.status(201).json(assignment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// Get All Assignments

router.get("/", async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .populate("courseId");

    res.status(200).json(assignments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;