require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const drawingRoutes = require("./routes/drawingRoutes"); // NEW
const protect = require("./middleware/authMiddleware");
const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "1mb" })); // CHANGED

// Authentication routes
app.use("/api/auth", authRoutes);

// Drawing routes
app.use("/api/drawings", drawingRoutes); // NEW

// Test route
app.get("/", (req, res) => {
  res.send("Polyline Editor API is running!");
});
app.get("/api/auth/protected", protect, (req, res) => {
  res.json({
    message: "Access granted",
    userId: req.user.id,
  });
});

// Start server after connecting to MongoDB
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();