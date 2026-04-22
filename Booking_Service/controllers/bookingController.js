// controllers/bookingController.js
const bookingService = require("../services/bookingService");

exports.createBooking = async (req, res) => {
  try {
    const booking = await bookingService.createBooking(req.body);
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBookings = async (req, res) => {
  const data = await bookingService.getAllBookings();
  res.json(data);
};