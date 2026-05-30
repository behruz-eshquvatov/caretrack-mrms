import { Referral } from "../models/Referral.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { getPagination, paginated } from "../utils/pagination.js";

export async function listReferrals(req, res) {
  const { page, limit, skip } = getPagination(req.query);
  const filter = req.query.status ? { status: req.query.status } : {};
  const result = await paginated(Referral.find(filter).populate("patient fromDoctor").sort({ createdAt: -1 }).skip(skip).limit(limit), Referral.countDocuments(filter), { page, limit });
  res.json({ success: true, ...result });
}

export async function createReferral(req, res) {
  const [patient, fromDoctor] = await Promise.all([
    Patient.exists({ _id: req.body.patient, isDeleted: false }),
    Doctor.exists({ _id: req.body.fromDoctor, isDeleted: false }),
  ]);
  if (!patient || !fromDoctor) return res.status(400).json({ success: false, message: "Referral must have valid patient and doctor" });
  const item = await Referral.create(req.body);
  await item.populate("patient fromDoctor");
  res.status(201).json({ success: true, item });
}

export async function getReferral(req, res) {
  const item = await Referral.findById(req.params.id).populate("patient fromDoctor");
  if (!item) return res.status(404).json({ success: false, message: "Referral not found" });
  res.json({ success: true, item });
}

export async function updateReferralStatus(req, res) {
  const nextStatus = req.body.status;
  if (!["accepted", "completed"].includes(nextStatus)) {
    return res.status(400).json({ success: false, message: "Invalid referral status transition" });
  }

  const referral = await Referral.findById(req.params.id);
  if (!referral) return res.status(404).json({ success: false, message: "Referral not found" });

  const canAccept = referral.status === "pending" && nextStatus === "accepted";
  const canComplete = referral.status === "accepted" && nextStatus === "completed";
  if (!canAccept && !canComplete) {
    return res.status(400).json({
      success: false,
      message: "Invalid referral status change for current referral state",
    });
  }

  referral.status = nextStatus;
  await referral.save();
  const item = await referral.populate("patient fromDoctor");
  if (!item) return res.status(404).json({ success: false, message: "Referral not found" });
  res.json({ success: true, item });
}
