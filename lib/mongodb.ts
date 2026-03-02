import { log } from "console";
import mongoose from "mongoose";
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(mongoURI);

    if (!conn) {
      throw new Error("mongodb is not able  connect ");
    }
  } catch (err: unknown) {
    if (err instanceof Error) {
      log(err.message);
    } else {
      log("An unexpected error occurred", err);
    }
  }
};

export default connectDB;
