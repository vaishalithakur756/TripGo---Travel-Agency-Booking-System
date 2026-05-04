import mongoose from "mongoose";
import "dotenv/config";
import bookingModel from "./models/bookingModel.js"; // Adjust path if needed
import connectDB from "./config/mongodb.js";

const fixAllocations = async () => {
    try {
        console.log("Connecting to database...");
        await connectDB();

        console.log("Finding pending bookings...");
        const result = await bookingModel.updateMany(
            { status: "pending" },
            { $set: { status: "confirmed" } }
        );

        console.log(`Updated ${result.modifiedCount} bookings from 'pending' to 'confirmed'.`);

        console.log("Done!");
        process.exit(0);
    } catch (error) {
        console.error("Error updating bookings:", error);
        process.exit(1);
    }
};

fixAllocations();
