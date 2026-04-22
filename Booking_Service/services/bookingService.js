// services/bookingService.js
const Booking = require("../models/Booking");
const { sendBookingCreated } = require("../kafka/producer");

const createBooking = async (data) => {
  const booking = new Booking(data);
  const saved = await booking.save();

  // Publish event
  // await sendBookingCreated(saved);

  return saved;
};

const getAllBookings = async () => {
  return await Booking.find();
};

module.exports = { createBooking, getAllBookings };