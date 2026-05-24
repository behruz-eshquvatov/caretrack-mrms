import { Diagnosis } from "../models/Diagnosis.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { ROLES } from "../utils/permissions.js";

export async function globalSearch(req, res) {
  const type = req.query.type || "patients";
  if (type === "diagnoses" && ![ROLES.ADMIN, ROLES.CLINICIAN].includes(req.user.role)) {
    return res.status(403).json({ success: false, message: "Access denied" });
  }
  const q = new RegExp(req.query.q || "", "i");
  const map = {
    patients: () => Patient.find({ isDeleted: false, $or: [{ firstName: q }, { lastName: q }, { phone: q }] }).limit(10),
    doctors: () => Doctor.find({ isDeleted: false, $or: [{ fullName: q }, { specialty: q }, { department: q }] }).limit(10),
    diagnoses: () => Diagnosis.find({ isDeleted: false, $or: [{ title: q }, { icdCode: q }] }).populate("patient doctor").limit(10),
  };
  const items = await (map[type] || map.patients)();
  res.json({ success: true, items });
}
