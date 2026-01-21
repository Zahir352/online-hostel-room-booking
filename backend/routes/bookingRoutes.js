const express = require("express");
const Booking = require("../models/Booking");
const Room = require("../models/Room");

const router = express.Router();

// BOOK ROOM (USER-WISE)
router.post("/book", async (req, res) => {
  try {
    const { userId, roomId } = req.body;

    // save booking
    const booking = new Booking({
      userId,
      roomId
    });
    await booking.save();

    // mark room as booked
    await Room.findByIdAndUpdate(roomId, {
      available: false
    });

    res.json({ message: "Room booked successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET BOOKINGS OF A USER
router.get("/user/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({
      userId: req.params.userId
    }).populate("roomId");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CANCEL BOOKING (USER-WISE)
router.delete("/cancel/:bookingId", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // make room available again
    await Room.findByIdAndUpdate(booking.roomId, {
      available: true
    });

    // delete booking
    await Booking.findByIdAndDelete(req.params.bookingId);

    res.json({ message: "Booking cancelled successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;
