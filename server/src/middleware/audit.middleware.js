import { AuditLog } from "../models/AuditLog.js";

export async function writeAudit({ req, action, entityType, entityId, description }) {
  try {
    await AuditLog.create({
      user: req.user?._id,
      action,
      entityType,
      entityId,
      description,
      ipAddress: req.ip,
    });
  } catch (error) {
    console.error("Audit log failed:", error.message);
  }
}
