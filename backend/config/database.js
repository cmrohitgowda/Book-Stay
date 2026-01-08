import dotenv from "dotenv";

dotenv.config();

import mongoose from "mongoose";

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB is Connected");
  } catch (err) {
    console.error("MongoDB connection failed", err);
  }
}

export default connectDB;
