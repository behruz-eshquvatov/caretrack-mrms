import mongoose from "mongoose";

const referralSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    fromDoctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    toDepartment: { type: String, required: true, trim: true },
    reason: { type: String, required: true, trim: true },
    priority: { type: String, enum: ["normal", "urgent"], default: "normal" },
    status: { type: String, enum: ["pending", "accepted", "completed"], default: "pending" },
  },
  { timestamps: true },
);

export const Referral = mongoose.model("Referral", referralSchema);
