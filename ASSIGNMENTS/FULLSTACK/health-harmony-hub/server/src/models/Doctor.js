import mongoose from "mongoose";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const scheduleSchema = new mongoose.Schema(
  {
    dayOfWeek: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
  },
  { _id: false },
);

const doctorSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    specialty: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [emailPattern, "Email must be valid"],
    },
    schedule: [scheduleSchema],
    status: {
      type: String,
      enum: ["available", "unavailable", "on_leave"],
      default: "available",
    },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Doctor = mongoose.model("Doctor", doctorSchema);
