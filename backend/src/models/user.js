// src/models/User.js
import mongoose from "mongoose";
import User from "../models/user.js";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String, default: "" },
  bio: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
