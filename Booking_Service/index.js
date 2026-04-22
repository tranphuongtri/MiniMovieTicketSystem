// index.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const { connectProducer } = require("./kafka/producer");

const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/bookings", bookingRoutes);

const start = async () => {
  await connectDB();
  // await connectProducer();

  app.listen(8083, () => {
    console.log("Booking Service running on port 8083");
  });
};

start();