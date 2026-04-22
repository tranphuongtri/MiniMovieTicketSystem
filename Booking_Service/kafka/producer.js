// kafka/producer.js
const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "booking-service",
  brokers: ["localhost:9092"]
});

const producer = kafka.producer();

const connectProducer = async () => {
  await producer.connect();
};

const sendBookingCreated = async (data) => {
  await producer.send({
    topic: "BOOKING_CREATED",
    messages: [
      { value: JSON.stringify(data) }
    ]
  });
};

module.exports = { connectProducer, sendBookingCreated };