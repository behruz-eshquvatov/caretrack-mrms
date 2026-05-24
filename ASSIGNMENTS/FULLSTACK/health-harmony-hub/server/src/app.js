import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/error.middleware.js";
import appointmentRoutes from "./routes/appointment.routes.js";
import auditRoutes from "./routes/audit.routes.js";
import authRoutes from "./routes/auth.routes.js";
import diagnosisRoutes from "./routes/diagnosis.routes.js";
import doctorRoutes from "./routes/doctor.routes.js";
import icdRoutes from "./routes/icd.routes.js";
import patientRoutes from "./routes/patient.routes.js";
import referralRoutes from "./routes/referral.routes.js";
import registrationRoutes from "./routes/registration.routes.js";
import reportRoutes from "./routes/report.routes.js";
import searchRoutes from "./routes/search.routes.js";
import userRoutes from "./routes/user.routes.js";

export function createApp() {
  const app = express();
  app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/v1/health", (_req, res) => {
    res.json({ success: true, service: "caretrack-mrms-api" });
  });

  app.use("/api/v1/auth", authRoutes);
  app.use("/api/v1/users", userRoutes);
  app.use("/api/v1/doctors", doctorRoutes);
  app.use("/api/v1/patients", patientRoutes);
  app.use("/api/v1/registrations", registrationRoutes);
  app.use("/api/v1/diagnoses", diagnosisRoutes);
  app.use("/api/v1/icd", icdRoutes);
  app.use("/api/v1/appointments", appointmentRoutes);
  app.use("/api/v1/referrals", referralRoutes);
  app.use("/api/v1/reports", reportRoutes);
  app.use("/api/v1/audit-logs", auditRoutes);
  app.use("/api/v1/search", searchRoutes);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
