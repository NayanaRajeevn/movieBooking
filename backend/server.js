require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

// --- Core middleware ---
app.use(cors());
app.use(express.json()); // parses JSON request bodies (needed for POST /api/bookings)

// --- Routes ---
app.use("/api", bookingRoutes);

// Simple health check so you can confirm the server is up
app.get("/", (req, res) => {
  res.send("Movie booking backend is running");
});

// --- MongoDB connection ---
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/movie_booking";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });
