import express from "express";
import {
    registerUser,
    verifyOTP,
    resendOTP,
    loginUser,
    updateUserProfile,
    deleteUser,
} from "../controllers/userController.js";
import multer from "multer";
import { authMiddleware } from "../middlewares/auth.js";

const upload = multer({ dest: "uploads/" });

const userRouter = express.Router();
console.log("User Routes Loaded");


userRouter.post("/register", registerUser);
userRouter.post("/verify-otp", verifyOTP);
userRouter.post("/resend-otp", resendOTP);
userRouter.post("/login", loginUser);
userRouter.put("/profile", authMiddleware, upload.single("photo"), updateUserProfile);
userRouter.delete("/delete", authMiddleware, deleteUser);

export default userRouter;
