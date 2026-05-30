import { Router } from "express";
import { searchIcd, validateIcd } from "../controllers/diagnosis.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { ROLES } from "../utils/permissions.js";

const router = Router();
router.use(requireAuth, allowRoles(ROLES.ADMIN, ROLES.CLINICIAN));
router.get("/search", searchIcd);
router.get("/validate/:code", validateIcd);

export default router;
