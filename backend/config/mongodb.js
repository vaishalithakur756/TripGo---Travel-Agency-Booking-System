import mongoose from "mongoose";

const connectDB = async () => {
  mongoose.connection.on("connected", () => {
    console.log("Connected to MongoDB");
  });

  mongoose.connection.on("error", (err) => {
    console.log("MongoDB connection error:", err);
  });

  try {
    // Set a timeout for connection to avoid hanging forever
    await mongoose.connect(`${process.env.MONGODB_URI}/TripGo`, {
      serverSelectionTimeoutMS: 5000, 
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error.message);
    // In production, you might want to exit, but for dev we can log the error.
    // process.exit(1);
  }
};

export default connectDB;
