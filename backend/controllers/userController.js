import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Configure Nodemailer transporter lazily to prevent server crash if not installed
let transporter;
const setupTransporter = async () => {
  if (transporter) return transporter;
  try {
    const nodemailerModule = await import("nodemailer");
    const nodemailer = nodemailerModule.default || nodemailerModule;
    
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn("EMAIL_USER or EMAIL_PASS not set in .env. Falling back to console.");
      return null;
    }

    // Check if password looks like a standard password vs App Password
    if (process.env.EMAIL_PASS.length < 12 && process.env.EMAIL_USER.includes("gmail.com")) {
      console.warn("WARNING: EMAIL_PASS seems too short for a Gmail App Password.");
      console.warn("Go to: https://myaccount.google.com/apppasswords to generate one.");
    }

    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    console.log("Email transporter configured successfully");
    return transporter;
  } catch (error) {
    console.warn("Nodemailer failed to load:", error.message);
    return null;
  }
};

/*
 * Register a new user
 * @route POST /api/user/register
 */
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password || !phone) {
      return res.json({ success: false, message: "All fields are required" });
    }

    const userExists = await userModel.findOne({ email });
    if (userExists) {
      return res.json({ success: false, message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

    const userData = {
      name,
      email,
      password: hashedPassword,
      phone,
      otp,
      otpExpiresAt,
      isVerified: false,
    };

    const newUser = new userModel(userData);
    await newUser.save();

    // Send OTP via Email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "TripGo - Verify Your Registration",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #3b82f6; text-align: center;">Welcome to TripGo!</h2>
          <p>Hello ${name},</p>
          <p>Thank you for registering. Please use the following OTP to verify your email address:</p>
          <div style="font-size: 24px; font-weight: bold; background: #f3f4f6; color: #3b82f6; padding: 10px; text-align: center; border-radius: 5px; margin: 20px 0;">
            ${otp}
          </div>
          <p>This OTP is valid for 5 minutes. If you did not request this, please ignore this email.</p>
          <p>Cheers,<br/>The TripGo Team</p>
        </div>
      `,
    };

    try {
      const mailTransporter = await setupTransporter();
      if (mailTransporter) {
        await mailTransporter.sendMail(mailOptions);
        console.log(`OTP Email sent to ${email}`);
      } else {
        console.log(`-----------------------------------------`);
        console.log(`MOCK EMAIL to ${email}: Your OTP is ${otp}`);
        console.log(`-----------------------------------------`);
      }
    } catch (mailError) {
      console.error("Error sending email:", mailError);
      console.log(`-----------------------------------------`);
      console.log(`MOCK EMAIL fallback for ${email}: OTP is ${otp}`);
      console.log(`-----------------------------------------`);
    }

    res.json({
      success: true,
      message: "Registration successful. Please verify OTP sent to your email.",
      email, // Return email to help frontend reference the user
    });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};

/*
 * Verify OTP
 * @route POST /api/user/verify-otp
 */
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.json({ success: false, message: "Email and OTP are required" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    if (user.isVerified) {
      return res.json({ success: false, message: "User already verified" });
    }

    if (user.otp !== otp) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    if (Date.now() > user.otpExpiresAt) {
      return res.json({ success: false, message: "OTP has expired" });
    }

    user.isVerified = true;
    user.otp = ""; // Clear OTP after verification
    user.otpExpiresAt = 0;
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.json({
      success: true,
      message: "Phone number verified successfully",
      token,
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};

/*
 * Resend OTP
 * @route POST /api/user/resend-otp
 */
export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.json({ success: false, message: "Email is required" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = Date.now() + 5 * 60 * 1000;

    user.otp = otp;
    user.otpExpiresAt = otpExpiresAt;
    await user.save();

    // Send OTP via Email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "TripGo - Resend OTP",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #3b82f6; text-align: center;">Verification OTP</h2>
          <p>Hello,</p>
          <p>Your new OTP for TripGo verification is:</p>
          <div style="font-size: 24px; font-weight: bold; background: #f3f4f6; color: #3b82f6; padding: 10px; text-align: center; border-radius: 5px; margin: 20px 0;">
            ${otp}
          </div>
          <p>This OTP is valid for 5 minutes.</p>
          <p>Cheers,<br/>The TripGo Team</p>
        </div>
      `,
    };

    try {
      const mailTransporter = await setupTransporter();
      if (mailTransporter) {
        await mailTransporter.sendMail(mailOptions);
        console.log(`OTP Resent Email sent to ${email}`);
      } else {
        console.log(`-----------------------------------------`);
        console.log(`MOCK EMAIL (Resend) to ${email}: OTP is ${otp}`);
        console.log(`-----------------------------------------`);
      }
    } catch (mailError) {
      console.error("Error resending email:", mailError);
      console.log(`-----------------------------------------`);
      console.log(`MOCK EMAIL (Resend fallback) to ${email}: OTP is ${otp}`);
      console.log(`-----------------------------------------`);
    }

    res.json({ success: true, message: "OTP resent successfully to your email." });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};

/*
 * Login a user
 * @route POST /api/user/login
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({ success: false, message: "All fields are required" });
    }
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (isMatch) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      return res.json({ success: true, token, user: { name: user.name } });
    } else {
      return res.json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};

/*
 * Update user profile
 * @route PUT /api/user/profile
 */
export const updateUserProfile = async (req, res) => {
  try {
    const { name, phone, address, bio } = req.body;
    const userId = req.userId; // Extracted from authMiddleware
    let photo = req.file ? req.file.filename : undefined;

    // Build update object
    const updateData = {};
    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (address) updateData.address = address;
    if (bio) updateData.bio = bio;
    if (photo) updateData.photo = photo;

    // Use userId from request (ensure middleware or request body provides it)
    // Note: In a real app, userId should come from auth middleware (req.user.id)
    // Here we assume it's passed in the body for simplicity as per current auth flow context

    if (!userId) {
      return res.json({ success: false, message: "User ID is required" });
    }

    const user = await userModel.findByIdAndUpdate(userId, updateData, { new: true });

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};

/*
 * Delete user account
 * @route DELETE /api/user/delete
 */
export const deleteUser = async (req, res) => {
  try {
    const userId = req.userId; // Extracted from authMiddleware

    if (!userId) {
      return res.json({ success: false, message: "User ID is required" });
    }

    const user = await userModel.findByIdAndDelete(userId);

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "Account deleted successfully" });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};
