const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  status: { 
    type: String, 
    enum: ["to-do", "in-progress", "completed"], 
    default: "todo" 
  },
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
