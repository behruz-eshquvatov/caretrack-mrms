import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { ACTIONS, ROLES } from "../utils/permissions.js";
import { getPagination, paginated } from "../utils/pagination.js";
import { writeAudit } from "../middleware/audit.middleware.js";

const selectPublic = "-passwordHash";

export async function listUsers(req, res) {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.search) filter.$or = [{ fullName: new RegExp(req.query.search, "i") }, { email: new RegExp(req.query.search, "i") }];
  const result = await paginated(User.find(filter).select(selectPublic).sort({ createdAt: -1 }).skip(skip).limit(limit), User.countDocuments(filter), { page, limit });
  res.json({ success: true, ...result });
}

export async function createUser(req, res) {
  const { fullName, email, password, role } = req.body;
  if (!Object.values(ROLES).includes(role)) return res.status(400).json({ success: false, message: "Invalid role" });
  if (!password || password.length < 8) return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
  const user = await User.create({ fullName, email, role, passwordHash: await bcrypt.hash(password, 10) });
  await writeAudit({ req, action: ACTIONS.CREATE, entityType: "User", entityId: user._id, description: `Created user ${email}` });
  res.status(201).json({ success: true, item: await User.findById(user._id).select(selectPublic) });
}

export async function getUser(req, res) {
  const item = await User.findById(req.params.id).select(selectPublic);
  if (!item) return res.status(404).json({ success: false, message: "User not found" });
  res.json({ success: true, item });
}

export async function updateUser(req, res) {
  const updates = { ...req.body };
  delete updates.password;
  if (updates.role && !Object.values(ROLES).includes(updates.role)) return res.status(400).json({ success: false, message: "Invalid role" });
  const item = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).select(selectPublic);
  if (!item) return res.status(404).json({ success: false, message: "User not found" });
  await writeAudit({ req, action: ACTIONS.UPDATE, entityType: "User", entityId: item._id, description: `Updated user ${item.email}` });
  res.json({ success: true, item });
}

export async function deactivateUser(req, res) {
  const item = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true }).select(selectPublic);
  if (!item) return res.status(404).json({ success: false, message: "User not found" });
  await writeAudit({ req, action: ACTIONS.DELETE, entityType: "User", entityId: item._id, description: `Deactivated user ${item.email}` });
  res.json({ success: true, item });
}

export async function resetUserPassword(req, res) {
  const password = String(req.body.password || "");
  if (password.length < 8) {
    return res
      .status(400)
      .json({ success: false, message: "Password must be at least 8 characters" });
  }
  const user = await User.findById(req.params.id).select("+passwordHash");
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  user.passwordHash = await bcrypt.hash(password, 10);
  await user.save();
  await writeAudit({
    req,
    action: ACTIONS.UPDATE,
    entityType: "User",
    entityId: user._id,
    description: `Reset password for ${user.email}`,
  });
  res.json({ success: true, message: "Password reset successfully" });
}
