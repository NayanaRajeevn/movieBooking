const mongoose = require("mongoose");

/**
 * Minimal Show model.
 * If your teammate already has Movie/Theatre/Show models from the
 * "previous module", DO NOT duplicate this — instead just make sure
 * their Show schema has these fields (rows, seatsPerRow, pricePerSeat,
 * bookedSeats), or adapt the controller to read from their schema names.
 */
const showSchema = new mongoose.Schema(
  {
    movieTitle: { type: String, required: true },
    theatre: { type: String, required: true },
    date: { type: String, required: true }, // e.g. "2026-07-20"
    time: { type: String, required: true }, // e.g. "19:30"

    // Seat map configuration
    rows: { type: [String], default: ["A", "B", "C", "D", "E", "F", "G", "H"] },
    seatsPerRow: { type: Number, default: 9 },

    pricePerSeat: { type: Number, default: 250 },

    // Seats already booked for this show, e.g. ["A3", "A4", "B6"]
    bookedSeats: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Show", showSchema);
