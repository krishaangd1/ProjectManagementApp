const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// Get all tasks
router.get("/", async (req, res) => {
  const tasks = await Task.find().populate("assignedTo");
  res.json(tasks);
});

// Create task
router.post("/", async (req, res) => {
  const task = new Task({
    title: req.body.title,
    assignedTo: req.body.assignedTo,
    history: [{ status: "Backlog" }]
  });

  await task.save();
  res.json(task);
});

// Update task status
router.put("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.status = req.body.status;
  task.history.push({ status: req.body.status });
  await task.save();
  res.json(task);
});

module.exports = router;
