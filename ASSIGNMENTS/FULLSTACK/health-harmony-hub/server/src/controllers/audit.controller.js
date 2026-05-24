import { AuditLog } from "../models/AuditLog.js";
import { getPagination, paginated } from "../utils/pagination.js";

export async function listAuditLogs(req, res) {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.action) filter.action = req.query.action;
  if (req.query.entityType) filter.entityType = req.query.entityType;
  const result = await paginated(AuditLog.find(filter).populate("user", "fullName email role").sort({ createdAt: -1 }).skip(skip).limit(limit), AuditLog.countDocuments(filter), { page, limit });
  res.json({ success: true, ...result });
}

export async function getAuditLog(req, res) {
  const item = await AuditLog.findById(req.params.id).populate("user", "fullName email role");
  if (!item) return res.status(404).json({ success: false, message: "Audit log not found" });
  res.json({ success: true, item });
}
