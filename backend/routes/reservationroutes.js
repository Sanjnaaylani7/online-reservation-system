

const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");

// GET all reservations
router.get("/", async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.json({ success: true, data: reservations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST new reservation
router.post("/", async (req, res) => {
  try {
    const { name, email, date, time, seats } = req.body;
    const newReservation = new Reservation({ 
      name, 
      email, 
      date, 
      time, 
      guests: seats  // seats ko guests mein convert kar rahe hain
    });
    await newReservation.save();
    res.json({ success: true, data: newReservation });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE reservation
router.delete("/:id", async (req, res) => {
  try {
    await Reservation.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Reservation deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;