import { Diagnosis } from "../models/Diagnosis.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { ACTIONS } from "../utils/permissions.js";
import { getPagination, paginated } from "../utils/pagination.js";
import { writeAudit } from "../middleware/audit.middleware.js";

const ICD_SAMPLE = [
  { code: "J45.40", title: "Moderate persistent asthma" },
  { code: "I10", title: "Essential hypertension" },
  { code: "E11.9", title: "Type 2 diabetes mellitus" },
  { code: "G43.9", title: "Migraine, unspecified" },
  { code: "M54.5", title: "Low back pain" },
];

function diagnosisFilter(query) {
  const filter = { isDeleted: false };
  if (query.severity) filter.severity = query.severity;
  if (query.status) filter.status = query.status;
  if (query.search) filter.$or = [{ title: new RegExp(query.search, "i") }, { icdCode: new RegExp(query.search, "i") }];
  return filter;
}

export async function listDiagnoses(req, res) {
  const { page, limit, skip } = getPagination(req.query);
  const filter = diagnosisFilter(req.query);
  const result = await paginated(Diagnosis.find(filter).populate("patient doctor createdBy updatedBy").sort({ diagnosedDate: -1 }).skip(skip).limit(limit), Diagnosis.countDocuments(filter), { page, limit });
  res.json({ success: true, ...result });
}

export async function createDiagnosis(req, res) {
  const [patient, doctor] = await Promise.all([
    Patient.exists({ _id: req.body.patient, isDeleted: false }),
    Doctor.exists({ _id: req.body.doctor, isDeleted: false }),
  ]);
  if (!patient) return res.status(400).json({ success: false, message: "Diagnosis must belong to an existing patient" });
  if (!doctor) return res.status(400).json({ success: false, message: "Diagnosis must belong to an existing doctor" });
  const item = await Diagnosis.create({ ...req.body, createdBy: req.user._id, updatedBy: req.user._id });
  await item.populate("patient doctor createdBy updatedBy");
  await writeAudit({ req, action: ACTIONS.CREATE, entityType: "Diagnosis", entityId: item._id, description: `Created diagnosis ${item.icdCode}` });
  res.status(201).json({ success: true, item });
}

export async function getDiagnosis(req, res) {
  const item = await Diagnosis.findOne({ _id: req.params.id, isDeleted: false }).populate("patient doctor createdBy updatedBy");
  if (!item) return res.status(404).json({ success: false, message: "Diagnosis not found" });
  res.json({ success: true, item });
}

export async function updateDiagnosis(req, res) {
  if (req.body.patient) {
    const patient = await Patient.exists({ _id: req.body.patient, isDeleted: false });
    if (!patient) return res.status(400).json({ success: false, message: "Diagnosis must belong to an existing patient" });
  }
  if (req.body.doctor) {
    const doctor = await Doctor.exists({ _id: req.body.doctor, isDeleted: false });
    if (!doctor) return res.status(400).json({ success: false, message: "Diagnosis must belong to an existing doctor" });
  }
  const item = await Diagnosis.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, { ...req.body, updatedBy: req.user._id }, { new: true, runValidators: true }).populate("patient doctor createdBy updatedBy");
  if (!item) return res.status(404).json({ success: false, message: "Diagnosis not found" });
  res.json({ success: true, item });
}

export async function updateDiagnosisStatus(req, res) {
  const item = await Diagnosis.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, { status: req.body.status, updatedBy: req.user._id }, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ success: false, message: "Diagnosis not found" });
  res.json({ success: true, item });
}

export async function deleteDiagnosis(req, res) {
  const item = await Diagnosis.findByIdAndUpdate(req.params.id, { isDeleted: true, updatedBy: req.user._id }, { new: true });
  if (!item) return res.status(404).json({ success: false, message: "Diagnosis not found" });
  res.json({ success: true, item });
}

export async function searchIcd(req, res) {
  const q = String(req.query.q || "").toLowerCase();
  res.json({ success: true, items: ICD_SAMPLE.filter((item) => item.code.toLowerCase().includes(q) || item.title.toLowerCase().includes(q)) });
}

export async function validateIcd(req, res) {
  const item = ICD_SAMPLE.find((x) => x.code.toLowerCase() === req.params.code.toLowerCase());
  res.json({ success: true, valid: !!item, item });
}
