import { Router } from "express";
import {
  approveRegistration,
  pendingRegistrations,
  rejectRegistration,
} from "../controllers/patient.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { ROLES } from "../utils/permissions.js";

const router = Router();
router.use(requireAuth);
router.get("/pending", allowRoles(ROLES.ADMIN, ROLES.RECEPTIONIST), pendingRegistrations);
router.patch("/:patientId/approve", allowRoles(ROLES.ADMIN), approveRegistration);
router.patch("/:patientId/reject", allowRoles(ROLES.ADMIN), rejectRegistration);

export default router;
