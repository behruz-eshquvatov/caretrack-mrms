import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    dateOfBirth: {
      type: Date,
      required: true,
      validate: {
        validator(value) {
          return value <= new Date();
        },
        message: "Date of birth cannot be in the future",
      },
    },
    gender: { type: String, required: true, enum: ["Female", "Male", "Other"] },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    emergencyContactName: { type: String, required: true, trim: true },
    emergencyContactPhone: { type: String, required: true, trim: true },
    assignedDoctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    registrationStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    registeredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    clinicalNotesSummary: { type: String, default: "" },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Patient = mongoose.model("Patient", patientSchema);
