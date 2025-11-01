import mongoose from "mongoose";

const client = mongoose.createConnection("mongodb://localhost:27017/estacionamento");

client.on("connected", () => {
  console.log("Mongoose connected to MongoDB");
});

client.on("error", (err) => {
  console.error("Mongoose connection error:", err);
});

export { client };