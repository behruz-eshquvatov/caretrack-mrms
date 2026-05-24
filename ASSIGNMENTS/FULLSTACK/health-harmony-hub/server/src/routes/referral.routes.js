import { Router } from "express";
import { createReferral, getReferral, listReferrals, updateReferralStatus } from "../controllers/referral.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { ROLES } from "../utils/permissions.js";

const router = Router();
router.use(requireAuth, allowRoles(ROLES.ADMIN, ROLES.CLINICIAN));
router.get("/", listReferrals);
router.post("/", createReferral);
router.get("/:id", getReferral);
router.patch("/:id/status", updateReferralStatus);
export default router;
