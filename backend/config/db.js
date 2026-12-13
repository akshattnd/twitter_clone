import mongoose from "mongoose";

export async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log("mongodb connected")
  } catch (error) {
    console.log("error while connecting database", error.message);
  }
}
