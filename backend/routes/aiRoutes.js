import express from "express";
import { getAiResponse } from "../controllers/aiController.js";

const router = express.Router();

router.post("/chat", getAiResponse);

export default router;
