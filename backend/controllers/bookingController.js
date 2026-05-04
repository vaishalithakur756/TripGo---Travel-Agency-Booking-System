import bookingModel from "../models/bookingModel.js";

/*
 * Create a new booking
 */
export const createBooking = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      travelers,
      members,
      specialRequests,
      tourId,
      tourTitle,
      totalPrice,
      bookAt,
      location,
    } = req.body;

    const userId = req.userId;

    if (
      !name ||
      !email ||
      !phone ||
      !tourId ||
      !tourTitle ||
      !totalPrice ||
      !bookAt ||
      !location ||
      !userId
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    const newBooking = new bookingModel({
      userId,
      name,
      email,
      phone,
      travelers: parseInt(travelers, 10),
      members: members || [],
      specialRequests,
      tourId,
      tourTitle,
      totalPrice: parseFloat(totalPrice),
      bookAt: new Date(bookAt),
      location,
      status: "confirmed", // Auto-confirm bookings
    });

    const savedBooking = await newBooking.save();

    res.status(201).json({
      success: true,
      booking: savedBooking,
      message: "Booking created successfully",
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/*
 * Get and show all bookings of logged in user
 */
export const getBookings = async (req, res) => {
  try {
    const userId = req.userId;

    const bookings = await bookingModel
      .find({ userId })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, bookings });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(400).json({ success: false, message: error.message });
  }
};

/*
 * Cancel a booking
 */
export const cancelBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const userId = req.userId;

    const booking = await bookingModel.findOneAndUpdate(
      { _id: bookingId, userId },
      { status: "cancelled" },
      { new: true }
    );

    if (!booking) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    }

    res.status(200).json({ success: true, message: "Booking cancelled", booking });
  } catch (error) {
    console.error("Error cancelling booking:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
