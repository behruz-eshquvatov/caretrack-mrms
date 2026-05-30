import { Router } from "express";
import { getAuditLog, listAuditLogs } from "../controllers/audit.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { ROLES } from "../utils/permissions.js";

const router = Router();
router.use(requireAuth, allowRoles(ROLES.ADMIN));
router.get("/", listAuditLogs);
router.get("/:id", getAuditLog);
export default router;
