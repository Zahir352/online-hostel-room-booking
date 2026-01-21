const express = require("express");
const Room = require("../models/Room");

const router = express.Router();

// GET ALL ROOMS
router.get("/", async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ADD ROOM
router.post("/add", async (req, res) => {
  try {
    const room = new Room(req.body);
    await room.save();
    res.json({ message: "Room added successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CANCEL ROOM (BOOKED → AVAILABLE)
router.put("/cancel/:id", async (req, res) => {
  try {
    await Room.findByIdAndUpdate(req.params.id, {
      available: true
    });
    res.json({ message: "Room cancelled successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// BOOK ROOM (AVAILABLE → BOOKED)
router.put("/book/:id", async (req, res) => {
  try {
    await Room.findByIdAndUpdate(req.params.id, {
      available: false
    });
    res.json({ message: "Room booked successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
