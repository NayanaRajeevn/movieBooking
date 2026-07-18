const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth");
const {
  getSeatStatus,
  createBooking,
  getBookingById,
  getUserBookings,
} = require("../controllers/bookingController");

// Public: anyone can see seat availability before logging in
router.get("/shows/:showId/seats", getSeatStatus);

// Protected: requires a logged-in user
router.post("/bookings", verifyToken, createBooking);
router.get("/bookings/mine", verifyToken, getUserBookings);
router.get("/bookings/:id", verifyToken, getBookingById);

module.exports = router;

/**
 * In your main server.js, mount this with:
 *   const bookingRoutes = require("./routes/bookingRoutes");
 *   app.use("/api", bookingRoutes);
 *
 * Resulting endpoints:
 *   GET  /api/shows/:showId/seats
 *   POST /api/bookings
 *   GET  /api/bookings/mine
 *   GET  /api/bookings/:id
 */
