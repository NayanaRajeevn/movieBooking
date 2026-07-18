// seedShow.js
// Run with: node seedShow.js
// Creates one test Show document matching your real models/Show.js schema.

require("dotenv").config();
const mongoose = require("mongoose");
const Show = require("./models/Show"); // adjust path if this file isn't in your backend root

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/movie_booking";

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    const show = await Show.create({
      movieTitle: "Inception",
      theatre: "PVR Cinemas",
      date: "2026-07-20",
      time: "19:30",
      rows: ["A", "B", "C", "D", "E", "F", "G", "H"],
      seatsPerRow: 9,
      pricePerSeat: 250,
      bookedSeats: [], // no seats booked yet, so all are free to select
    });

    console.log("Test Show created successfully!");
    console.log("Show ID:", show._id.toString());
    console.log("\nUse this in App.js:");
    console.log(`<Booking showId="${show._id.toString()}" />`);

    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
}

seed();
