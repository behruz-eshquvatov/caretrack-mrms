import { Appointment } from "../models/Appointment.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { getPagination, paginated } from "../utils/pagination.js";

function appointmentFilter(query) {
  const filter = {};
  if (query.doctor) filter.doctor = query.doctor;
  if (query.status) filter.status = query.status;
  if (query.date) {
    const start = new Date(query.date);
    const end = new Date(query.date);
    end.setDate(end.getDate() + 1);
    filter.appointmentDate = { $gte: start, $lt: end };
  }
  return filter;
}

export async function listAppointments(req, res) {
  const { page, limit, skip } = getPagination(req.query);
  const filter = appointmentFilter(req.query);
  const result = await paginated(Appointment.find(filter).populate("patient doctor createdBy").sort({ appointmentDate: 1 }).skip(skip).limit(limit), Appointment.countDocuments(filter), { page, limit });
  res.json({ success: true, ...result });
}

export async function createAppointment(req, res) {
  const [patient, doctor] = await Promise.all([Patient.exists({ _id: req.body.patient, isDeleted: false }), Doctor.exists({ _id: req.body.doctor, isDeleted: false })]);
  if (!patient || !doctor) return res.status(400).json({ success: false, message: "Appointment must have valid patient and doctor" });
  const item = await Appointment.create({ ...req.body, createdBy: req.user._id });
  await item.populate("patient doctor createdBy");
  res.status(201).json({ success: true, item });
}

export async function getAppointment(req, res) {
  const item = await Appointment.findById(req.params.id).populate("patient doctor createdBy");
  if (!item) return res.status(404).json({ success: false, message: "Appointment not found" });
  res.json({ success: true, item });
}

export async function updateAppointment(req, res) {
  const item = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate("patient doctor createdBy");
  if (!item) return res.status(404).json({ success: false, message: "Appointment not found" });
  res.json({ success: true, item });
}

export async function updateAppointmentStatus(req, res) {
  const item = await Appointment.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }).populate("patient doctor createdBy");
  if (!item) return res.status(404).json({ success: false, message: "Appointment not found" });
  res.json({ success: true, item });
}

export async function deleteAppointment(req, res) {
  const item = await Appointment.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: "Appointment not found" });
  res.json({ success: true, item });
}
