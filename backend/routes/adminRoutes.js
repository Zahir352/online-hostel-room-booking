const express = require("express");
const Room = require("../models/Room");
const Booking = require("../models/Booking");

const router = express.Router();

// GET ALL ROOMS
router.get("/rooms", async (req, res) => {
  const rooms = await Room.find();
  res.json(rooms);
});

// ADD ROOM
router.post("/add-room", async (req, res) => {
  const room = new Room(req.body);
  await room.save();
  res.json({ message: "Room added" });
});

// GET ALL BOOKINGS
router.get("/bookings", async (req, res) => {
  const bookings = await Booking.find()
    .populate("roomId")
    .populate("userId");
  res.json(bookings);
});

// ADMIN CANCEL BOOKING
router.delete("/cancel-booking/:id", async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  await Room.findByIdAndUpdate(booking.roomId, { available: true });
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Booking cancelled" });
});

module.exports = router;
