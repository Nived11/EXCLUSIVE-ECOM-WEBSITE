import { Request, Response } from "express";
import { Otp } from "../models/otpModel";
import User from "../models/userModel"
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { sendOtpEmail } from "../utils/sendOtpMail";

// Generate OTP
export const generateOtp = async (req: Request, res: Response) => {
  const { name, email, password, purpose } = req.body;

  try {
    let user = null;

    if (purpose === "signup") {
      user = await User.findOne({ email });
      if (user) return res.status(400).json({ message: "User already exists" });

      const hashedPassword = await bcrypt.hash(password, 10);

      const otp = crypto.randomInt(100000, 999999).toString();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

      const otpDoc = new Otp({ name, email, password: hashedPassword, otp, purpose, expiresAt });
      await otpDoc.save();

      await sendOtpEmail(email, otp);
      return res.status(200).json({ message: "OTP sent", expiresAt });
    }

    if (purpose === "reset") {
      user = await User.findOne({ email });
      if (!user) return res.status(404).json({ message: "User not found" });

      const otp = crypto.randomInt(100000, 999999).toString();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

      const otpDoc = new Otp({ email, otp, purpose, expiresAt });
      await otpDoc.save();

      await sendOtpEmail(email, otp);
      return res.status(200).json({ message: "OTP sent", expiresAt });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};




// Verify OTP
export const verifyOtp = async (req: Request, res: Response) => {
  const { email, otp, purpose } = req.body;

  try {
    const otpDoc = await Otp.findOne({ email, otp, purpose });
    if (!otpDoc) return res.status(400).json({ message: "Invalid OTP" });

    if (otpDoc.expiresAt < new Date()) return res.status(400).json({ message: "OTP has expired" });

    if (purpose === "signup") {
      const newUser = await User.create({
        name: otpDoc.name,
        email: otpDoc.email,
        password: otpDoc.password,
      });
      await Otp.deleteOne({ _id: otpDoc._id });
      return res.status(201).json({ message: "User registered successfully", userId: newUser._id });
    }

    if (purpose === "reset") {
      await Otp.deleteOne({ _id: otpDoc._id });
      return res.status(200).json({ message: "OTP verified, you can now reset your password" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
