import { Router } from "express";
import {
  createDiagnosis,
  deleteDiagnosis,
  getDiagnosis,
  listDiagnoses,
  updateDiagnosis,
  updateDiagnosisStatus,
} from "../controllers/diagnosis.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { ROLES } from "../utils/permissions.js";

const router = Router();
router.use(requireAuth, allowRoles(ROLES.ADMIN, ROLES.CLINICIAN));
router.get("/", listDiagnoses);
router.post("/", createDiagnosis);
router.get("/:id", getDiagnosis);
router.patch("/:id", updateDiagnosis);
router.patch("/:id/status", updateDiagnosisStatus);
router.delete("/:id", allowRoles(ROLES.ADMIN), deleteDiagnosis);
export default router;
