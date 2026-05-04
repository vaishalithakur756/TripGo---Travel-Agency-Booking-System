import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import userRouter from "./routes/userRoutes.js";
import bookingRouter from "./routes/bookingRoute.js";
import feedbackRouter from "./routes/feedbackRoutes.js";
import adminRouter from "./routes/adminRoutes.js";

console.log("Server.js is starting up...");

const PORT = process.env.PORT || 4000;
const app = express();

app.use(express.json());
app.use(cors());

// Request Logger
app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
});

connectDB();
app.use("/uploads", express.static("uploads"));

app.use("/api/user", userRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/feedback", feedbackRouter);
app.use("/api/admin", adminRouter);

app.get("/", (req, res) => {
  res.send("API is Working!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
