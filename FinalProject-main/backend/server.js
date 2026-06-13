const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

// Debug Environment Variables
console.log("PORT =", process.env.PORT);
console.log("JWT_SECRET =", process.env.JWT_SECRET);

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Note Routes
app.use("/api/notes", noteRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});