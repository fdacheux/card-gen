import mongoose from "mongoose";

export default async function connectToDB() {
  if (mongoose.connection.readyState) {
    console.log("Using existing connection : ", mongoose.connection.name);
    return;
  }
  try {
    const mongoUri = process.env.MONGO;
    if (!mongoUri) {
      throw new Error("MONGO environment variable is not defined.");
    }
    await mongoose.connect(mongoUri);
    console.log("Connected to database : ", mongoose.connection.name);
  } catch (err) {
    throw new Error("Failed to connect to the Database.");
  }
}
