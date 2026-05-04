import express from "express";
import {
  createBooking,
  getBookings,
  cancelBooking,
} from "../controllers/bookingController.js";
import { authMiddleware } from "../middlewares/auth.js";

const bookingRouter = express.Router();

bookingRouter.post("/", authMiddleware, createBooking);
bookingRouter.get("/", authMiddleware, getBookings);
bookingRouter.put("/:id/cancel", authMiddleware, cancelBooking);

export default bookingRouter;
