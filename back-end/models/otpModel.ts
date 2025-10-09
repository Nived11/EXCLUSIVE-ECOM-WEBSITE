import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  name: { type: String }, // only for signup
  email: { type: String, required: true, lowercase: true, trim: true },
  password: { type: String }, // hashed password for signup
  otp: { type: String, required: true },
  purpose: { type: String, enum: ["signup", "reset"], required: true },
  expiresAt: { type: Date, default: Date.now, expires: 600 },
});

export const Otp = mongoose.model("Otp", otpSchema);
