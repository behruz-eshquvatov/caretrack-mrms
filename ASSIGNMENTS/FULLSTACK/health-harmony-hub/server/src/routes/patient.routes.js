import { Router } from "express";
import {
  assignDoctor,
  createPatient,
  deletePatient,
  getPatient,
  getPatientBasic,
  listPatients,
  patientDiagnoses,
  patientReport,
  updatePatient,
  updatePatientContact,
} from "../controllers/patient.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { ROLES } from "../utils/permissions.js";

const router = Router();
router.use(requireAuth);
router.get("/", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN, ROLES.RECEPTIONIST), listPatients);
router.post("/", allowRoles(ROLES.ADMIN, ROLES.RECEPTIONIST), createPatient);
router.get("/:id", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN), getPatient);
router.get("/:id/basic", allowRoles(ROLES.ADMIN, ROLES.RECEPTIONIST), getPatientBasic);
router.patch("/:id", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN), updatePatient);
router.patch("/:id/contact", allowRoles(ROLES.ADMIN, ROLES.RECEPTIONIST), updatePatientContact);
router.patch("/:id/assign-doctor", allowRoles(ROLES.ADMIN), assignDoctor);
router.delete("/:id", allowRoles(ROLES.ADMIN), deletePatient);
router.get("/:id/diagnoses", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN), patientDiagnoses);
router.get("/:id/report", allowRoles(ROLES.ADMIN, ROLES.CLINICIAN), patientReport);
export default router;
