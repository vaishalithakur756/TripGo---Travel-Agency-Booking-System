import express from 'express';
import Booking from '../models/bookingModel.js';

export const getStats = async (req, res) => {
    try {
        const totalBookings = await Booking.countDocuments();
        
        // Calculate total revenue
        const bookings = await Booking.find();
        const totalRevenue = bookings.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0);
        
        // Stats for chart: bookings per month (last 6 months)
        const stats = await Booking.aggregate([
            {
                $group: {
                    _id: { $month: "$createdAt" },
                    count: { $sum: 1 },
                    revenue: { $sum: "$totalPrice" }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        // Popular tours
        const popularTours = await Booking.aggregate([
            {
                $group: {
                    _id: "$tourTitle",
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        res.status(200).json({
            success: true,
            totalBookings,
            totalRevenue,
            stats,
            popularTours
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
