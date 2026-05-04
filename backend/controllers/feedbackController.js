import feedbackModel from "../models/feedbackModel.js";

/*
 * Add a new feedback
 * @route POST /api/feedback/add
 */
export const addFeedback = async (req, res) => {
    try {
        const { name, email, rating, message } = req.body;

        if (!name || !email || !rating || !message) {
            return res.json({ success: false, message: "All fields are required" });
        }

        const newFeedback = new feedbackModel({
            name,
            email,
            rating,
            message,
        });

        await newFeedback.save();

        res.json({ success: true, message: "Feedback submitted successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

/*
 * Get all feedbacks
 * @route GET /api/feedback/all
 */
export const getAllFeedbacks = async (req, res) => {
    try {
        const feedbacks = await feedbackModel.find().sort({ date: -1 });
        res.json({ success: true, feedbacks });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};
