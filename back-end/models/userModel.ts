import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {type:String},
  email: {type: String, required: true,unique: true,lowercase: true,  trim: true,},
  password: {type:String},
  createdAt: {type: Date, default: Date.now,},
  updatedAt: {type: Date, default: Date.now,},
});

export default mongoose.model("User", userSchema);
