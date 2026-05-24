import { Router } from "express";
import {
  createDoctor,
  deleteDoctor,
  getDoctor,
  getDoctorPatients,
  getDoctorSchedule,
  listDoctors,
  updateDoctor,
  updateDoctorSchedule,
} from "../controllers/doctor.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { ROLES } from "../utils/permissions.js";

const router = Router();
router.use(requireAuth);
router.get("/", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN, ROLES.RECEPTIONIST), listDoctors);
router.post("/", allowRoles(ROLES.ADMIN), createDoctor);
router.get("/:id", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN, ROLES.RECEPTIONIST), getDoctor);
router.patch("/:id", allowRoles(ROLES.ADMIN), updateDoctor);
router.delete("/:id", allowRoles(ROLES.ADMIN), deleteDoctor);
router.get("/:id/patients", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN), getDoctorPatients);
router.get("/:id/schedule", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN, ROLES.RECEPTIONIST), getDoctorSchedule);
router.patch("/:id/schedule", allowRoles(ROLES.ADMIN), updateDoctorSchedule);
export default router;
