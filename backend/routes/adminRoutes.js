import express from 'express';
import { getStats, getAllBookings } from '../controllers/adminController.js';

const router = express.Router();

router.get('/stats', getStats);
router.get('/bookings', getAllBookings);

export default router;
