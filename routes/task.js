const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/authMiddleware");
const TaskController = require("../controller/taskController");

// Create a new task
router.post("/create", verifyToken, TaskController.createTask);

// Get all tasks for logged-in user
router.get("/get", verifyToken, TaskController.getTasks);

// Update a task by ID
router.put("/update/:id", verifyToken, TaskController.updateTask);

// Delete a task by ID
router.delete("/delete/:id", verifyToken, TaskController.deleteTask);

// Update only the status 
router.patch("/update/:id/status", verifyToken, TaskController.updateTaskStatus);

module.exports = router;
