
require("dotenv").config();

// =======================
const express = require("express");
const bodyParser = require("body-parser");

// Database Connection
const connectDB = require("./config/db"); 
const app = express();
const PORT = process.env.PORT;
connectDB();


// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Routes
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");

app.use("/api/auth", authRoutes);
app.use("/api/task", taskRoutes);

// Basic route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
