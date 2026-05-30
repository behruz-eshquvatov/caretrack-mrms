import { Appointment } from "../models/Appointment.js";
import { Diagnosis } from "../models/Diagnosis.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { Referral } from "../models/Referral.js";
import { ACTIONS } from "../utils/permissions.js";
import { ROLES } from "../utils/permissions.js";
import { getPagination, paginated } from "../utils/pagination.js";
import { writeAudit } from "../middleware/audit.middleware.js";

const populatePatient = [
  { path: "assignedDoctor", select: "fullName specialty department phone email" },
  { path: "registeredBy", select: "fullName email role" },
];

function patientFilter(query) {
  const filter = { isDeleted: false };
  if (query.doctor) filter.assignedDoctor = query.doctor;
  if (query.status) filter.registrationStatus = query.status;
  if (query.search) filter.$or = [{ firstName: new RegExp(query.search, "i") }, { lastName: new RegExp(query.search, "i") }, { phone: new RegExp(query.search, "i") }];
  return filter;
}

export async function listPatients(req, res) {
  const { page, limit, skip } = getPagination(req.query);
  const filter = patientFilter(req.query);
  const result = await paginated(Patient.find(filter).populate(populatePatient).sort({ createdAt: -1 }).skip(skip).limit(limit), Patient.countDocuments(filter), { page, limit });
  res.json({ success: true, ...result });
}

export async function createPatient(req, res) {
  if (new Date(req.body.dateOfBirth) > new Date()) {
    return res.status(400).json({ success: false, message: "Date of birth cannot be in the future" });
  }
  const doctor = await Doctor.exists({ _id: req.body.assignedDoctor, isDeleted: false });
  if (!doctor) return res.status(400).json({ success: false, message: "Patient must have an assigned doctor" });
  const payload = { ...req.body, registeredBy: req.user._id };
  if (req.user.role === ROLES.RECEPTIONIST) {
    payload.registrationStatus = "pending";
  }
  const item = await Patient.create(payload);
  await item.populate(populatePatient);
  await writeAudit({ req, action: ACTIONS.CREATE, entityType: "Patient", entityId: item._id, description: `Registered patient ${item.firstName} ${item.lastName}` });
  res.status(201).json({ success: true, item });
}

export async function getPatient(req, res) {
  const item = await Patient.findOne({ _id: req.params.id, isDeleted: false }).populate(populatePatient);
  if (!item) return res.status(404).json({ success: false, message: "Patient not found" });
  res.json({ success: true, item });
}

export async function getPatientBasic(req, res) {
  const item = await Patient.findOne({ _id: req.params.id, isDeleted: false })
    .select("firstName lastName phone address registrationStatus assignedDoctor")
    .populate("assignedDoctor", "fullName specialty department");
  if (!item) return res.status(404).json({ success: false, message: "Patient not found" });
  res.json({ success: true, item });
}

export async function updatePatient(req, res) {
  if (req.body.dateOfBirth && new Date(req.body.dateOfBirth) > new Date()) {
    return res.status(400).json({ success: false, message: "Date of birth cannot be in the future" });
  }
  if (req.body.assignedDoctor) {
    const doctor = await Doctor.exists({ _id: req.body.assignedDoctor, isDeleted: false });
    if (!doctor) return res.status(400).json({ success: false, message: "Patient must have an assigned doctor" });
  }
  const item = await Patient.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, req.body, { new: true, runValidators: true }).populate(populatePatient);
  if (!item) return res.status(404).json({ success: false, message: "Patient not found" });
  await writeAudit({ req, action: ACTIONS.UPDATE, entityType: "Patient", entityId: item._id, description: `Updated patient ${item.firstName} ${item.lastName}` });
  res.json({ success: true, item });
}

export async function updatePatientContact(req, res) {
  const { phone, address, emergencyContactName, emergencyContactPhone } = req.body;
  const item = await Patient.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, { phone, address, emergencyContactName, emergencyContactPhone }, { new: true, runValidators: true }).populate(populatePatient);
  if (!item) return res.status(404).json({ success: false, message: "Patient not found" });
  res.json({ success: true, item });
}

export async function assignDoctor(req, res) {
  const doctor = await Doctor.exists({ _id: req.body.assignedDoctor, isDeleted: false });
  if (!doctor) return res.status(400).json({ success: false, message: "Patient must have an assigned doctor" });
  const item = await Patient.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, { assignedDoctor: req.body.assignedDoctor }, { new: true, runValidators: true }).populate(populatePatient);
  if (!item) return res.status(404).json({ success: false, message: "Patient not found" });
  res.json({ success: true, item });
}

export async function deletePatient(req, res) {
  const item = await Patient.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
  if (!item) return res.status(404).json({ success: false, message: "Patient not found" });
  await writeAudit({ req, action: ACTIONS.DELETE, entityType: "Patient", entityId: item._id, description: `Soft deleted patient ${item.firstName} ${item.lastName}` });
  res.json({ success: true, item });
}

export async function patientDiagnoses(req, res) {
  const items = await Diagnosis.find({ patient: req.params.id, isDeleted: false }).populate("doctor patient");
  res.json({ success: true, items });
}

export async function patientReport(req, res) {
  const [patient, diagnoses, appointments, referrals] = await Promise.all([
    Patient.findById(req.params.id).populate(populatePatient),
    Diagnosis.find({ patient: req.params.id, isDeleted: false }).populate("doctor"),
    Appointment.find({ patient: req.params.id }).populate("doctor"),
    Referral.find({ patient: req.params.id }).populate("fromDoctor"),
  ]);
  if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });
  res.json({ success: true, report: { patient, diagnoses, appointments, referrals } });
}

export async function pendingRegistrations(_req, res) {
  const items = await Patient.find({ registrationStatus: "pending", isDeleted: false }).populate(populatePatient);
  res.json({ success: true, items });
}

export async function approveRegistration(req, res) {
  const patient = await Patient.findOne({ _id: req.params.patientId, isDeleted: false });
  if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });
  if (patient.registrationStatus !== "pending") {
    return res.status(400).json({
      success: false,
      message: "Only pending registrations can be approved",
    });
  }
  patient.registrationStatus = "approved";
  await patient.save();
  const item = await patient.populate(populatePatient);
  if (!item) return res.status(404).json({ success: false, message: "Patient not found" });
  await writeAudit({ req, action: ACTIONS.UPDATE, entityType: "Patient", entityId: item._id, description: `Approved registration for ${item.firstName} ${item.lastName}` });
  res.json({ success: true, item });
}

export async function rejectRegistration(req, res) {
  const patient = await Patient.findOne({ _id: req.params.patientId, isDeleted: false });
  if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });
  if (patient.registrationStatus !== "pending") {
    return res.status(400).json({
      success: false,
      message: "Only pending registrations can be rejected",
    });
  }
  patient.registrationStatus = "rejected";
  await patient.save();
  const item = await patient.populate(populatePatient);
  if (!item) return res.status(404).json({ success: false, message: "Patient not found" });
  await writeAudit({ req, action: ACTIONS.UPDATE, entityType: "Patient", entityId: item._id, description: `Rejected registration for ${item.firstName} ${item.lastName}` });
  res.json({ success: true, item });
}
