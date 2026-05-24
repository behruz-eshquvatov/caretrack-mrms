import { Router } from "express";
import {
  createAppointment,
  deleteAppointment,
  getAppointment,
  listAppointments,
  updateAppointment,
  updateAppointmentStatus,
} from "../controllers/appointment.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { ROLES } from "../utils/permissions.js";

const router = Router();
router.use(requireAuth);
router.get("/", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN, ROLES.RECEPTIONIST), listAppointments);
router.post("/", allowRoles(ROLES.ADMIN, ROLES.RECEPTIONIST), createAppointment);
router.get("/:id", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN, ROLES.RECEPTIONIST), getAppointment);
router.patch("/:id", allowRoles(ROLES.ADMIN, ROLES.RECEPTIONIST), updateAppointment);
router.patch("/:id/status", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN, ROLES.RECEPTIONIST), updateAppointmentStatus);
router.delete("/:id", allowRoles(ROLES.ADMIN), deleteAppointment);
export default router;
