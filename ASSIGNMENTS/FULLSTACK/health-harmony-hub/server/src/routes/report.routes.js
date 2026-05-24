import { Router } from "express";
import { dashboardReport, diagnosesReport, doctorWorkload, patientReport } from "../controllers/report.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { ROLES } from "../utils/permissions.js";

const router = Router();
router.use(requireAuth);
router.get("/dashboard", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN, ROLES.RECEPTIONIST), dashboardReport);
router.get("/patients/:id", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN), patientReport);
router.get("/diagnoses", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN), diagnosesReport);
router.get("/doctors/:id/workload", allowRoles(ROLES.ADMIN), doctorWorkload);
export default router;
