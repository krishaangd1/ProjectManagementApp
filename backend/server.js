const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/users", require(path.join(__dirname, "routes", "userRoutes")));
app.use("/api/tasks", require(path.join(__dirname, "routes", "taskRoutes")));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/projectdb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
