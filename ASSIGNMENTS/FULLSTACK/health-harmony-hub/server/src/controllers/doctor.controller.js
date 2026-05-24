import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { ACTIONS } from "../utils/permissions.js";
import { getPagination, paginated } from "../utils/pagination.js";
import { writeAudit } from "../middleware/audit.middleware.js";

function doctorFilter(query) {
  const filter = { isDeleted: false };
  if (query.department) filter.department = query.department;
  if (query.specialty) filter.specialty = new RegExp(query.specialty, "i");
  if (query.search) filter.$or = [{ fullName: new RegExp(query.search, "i") }, { email: new RegExp(query.search, "i") }, { specialty: new RegExp(query.search, "i") }];
  return filter;
}

export async function listDoctors(req, res) {
  const { page, limit, skip } = getPagination(req.query);
  const filter = doctorFilter(req.query);
  const result = await paginated(Doctor.find(filter).sort({ fullName: 1 }).skip(skip).limit(limit), Doctor.countDocuments(filter), { page, limit });
  res.json({ success: true, ...result });
}

export async function createDoctor(req, res) {
  const item = await Doctor.create(req.body);
  await writeAudit({ req, action: ACTIONS.CREATE, entityType: "Doctor", entityId: item._id, description: `Created doctor ${item.fullName}` });
  res.status(201).json({ success: true, item });
}

export async function getDoctor(req, res) {
  const item = await Doctor.findOne({ _id: req.params.id, isDeleted: false });
  if (!item) return res.status(404).json({ success: false, message: "Doctor not found" });
  res.json({ success: true, item });
}

export async function updateDoctor(req, res) {
  const item = await Doctor.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, req.body, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ success: false, message: "Doctor not found" });
  await writeAudit({ req, action: ACTIONS.UPDATE, entityType: "Doctor", entityId: item._id, description: `Updated doctor ${item.fullName}` });
  res.json({ success: true, item });
}

export async function deleteDoctor(req, res) {
  const item = await Doctor.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
  if (!item) return res.status(404).json({ success: false, message: "Doctor not found" });
  await writeAudit({ req, action: ACTIONS.DELETE, entityType: "Doctor", entityId: item._id, description: `Soft deleted doctor ${item.fullName}` });
  res.json({ success: true, item });
}

export async function getDoctorPatients(req, res) {
  const items = await Patient.find({ assignedDoctor: req.params.id, isDeleted: false }).populate("assignedDoctor");
  res.json({ success: true, items });
}

export async function getDoctorSchedule(req, res) {
  const doctor = await Doctor.findOne({ _id: req.params.id, isDeleted: false }).select("schedule fullName");
  if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });
  res.json({ success: true, item: doctor });
}

export async function updateDoctorSchedule(req, res) {
  const doctor = await Doctor.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, { schedule: req.body.schedule || [] }, { new: true, runValidators: true });
  if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });
  await writeAudit({ req, action: ACTIONS.UPDATE, entityType: "Doctor", entityId: doctor._id, description: `Updated doctor schedule ${doctor.fullName}` });
  res.json({ success: true, item: doctor });
}
