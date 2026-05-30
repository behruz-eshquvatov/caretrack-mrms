export const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();

export const ageFromDob = (dob) => {
  if (!dob) return "—";
  const d = new Date(dob);
  const diff = Date.now() - d.getTime();
  return Math.floor(diff / (365.25 * 24 * 3600 * 1000));
};

export const fmtDate = (s) => {
  if (!s) return "—";
  const d = new Date(s);
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
};

export const ROLE_LABEL = {
  admin: "Administrator",
  doctor: "Doctor",
  patient: "Patient",
  receptionist: "Receptionist",
};

export const SEVERITY = ["mild", "moderate", "severe", "critical"];
export const DEPARTMENTS = [
  "Internal Medicine",
  "Neurosciences",
  "Children's Health",
  "Outpatient",
  "Surgery",
  "Emergency",
  "Radiology",
];
