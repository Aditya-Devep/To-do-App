// controllers/taskController.js
const Task = require("../model/task");

// Create new task
const createTask = async (req, res) => {
  try {
    let tasks = req.body;

    if (!Array.isArray(tasks)) {
      tasks = [tasks];
    }

    //  Add userId for each task
    const tasksWithUser = tasks.map(task => ({
      userId: req.user.userId, 
      title: task.title,
      status: task.status || "to-do"
    }));

    //  only one task
    if (tasksWithUser.length === 1) {
      const task = new Task(tasksWithUser[0]);
      await task.save();
      return res.status(201).json(task);
    }

    //  multiple tasks
    const createdTasks = await Task.insertMany(tasksWithUser);
    return res.status(201).json(createdTasks);

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


// Get all tasks 
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.userId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update a task
const updateTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      { title, description, status },
      { new: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete a task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId,
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update only task status
const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      { status },
      { new: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  updateTaskStatus,
};
