import { Appointment } from "../models/Appointment.js";
import { AuditLog } from "../models/AuditLog.js";
import { Diagnosis } from "../models/Diagnosis.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { Referral } from "../models/Referral.js";
import { User } from "../models/User.js";
import { ROLES } from "../utils/permissions.js";
import { patientReport } from "./patient.controller.js";

export async function dashboardReport(req, res) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  if (req.user.role === ROLES.ADMIN) {
    const [
      totalDoctors,
      totalPatients,
      activeDiagnoses,
      todaysAppointments,
      pendingRegistrations,
      pendingReferrals,
      totalUsers,
      recentAudit,
      pendingRegistrationList,
    ] = await Promise.all([
      Doctor.countDocuments({ isDeleted: false }),
      Patient.countDocuments({ isDeleted: false }),
      Diagnosis.countDocuments({ isDeleted: false, status: "active" }),
      Appointment.countDocuments({ appointmentDate: { $gte: today, $lt: tomorrow } }),
      Patient.countDocuments({ isDeleted: false, registrationStatus: "pending" }),
      Referral.countDocuments({ status: "pending" }),
      User.countDocuments({ isActive: true }),
      AuditLog.find({})
        .sort({ createdAt: -1 })
        .limit(8)
        .populate("user", "fullName role"),
      Patient.find({ isDeleted: false, registrationStatus: "pending" })
        .sort({ createdAt: -1 })
        .limit(8)
        .select("firstName lastName registrationStatus createdAt"),
    ]);

    return res.json({
      success: true,
      report: {
        role: ROLES.ADMIN,
        cards: {
          totalDoctors,
          totalPatients,
          activeDiagnoses,
          todaysAppointments,
          pendingRegistrations,
          pendingReferrals,
          totalUsers,
        },
        sections: {
          recentAudit,
          pendingRegistrations: pendingRegistrationList,
        },
      },
    });
  }

  if (req.user.role === ROLES.CLINICIAN) {
    const clinicianDoctor = await Doctor.findOne({ email: req.user.email, isDeleted: false }).select("_id");
    const patientScope = clinicianDoctor
      ? { isDeleted: false, assignedDoctor: clinicianDoctor._id, registrationStatus: "approved" }
      : { isDeleted: false, registrationStatus: "approved" };

    const [myPatients, todaysAppointments, activeDiagnoses, severeCriticalDiagnoses, pendingReferrals] =
      await Promise.all([
        Patient.countDocuments(patientScope),
        Appointment.countDocuments({
          appointmentDate: { $gte: today, $lt: tomorrow },
          ...(clinicianDoctor ? { doctor: clinicianDoctor._id } : {}),
        }),
        Diagnosis.countDocuments({ isDeleted: false, status: "active" }),
        Diagnosis.countDocuments({
          isDeleted: false,
          severity: { $in: ["severe", "critical"] },
          status: "active",
        }),
        Referral.countDocuments({ status: "pending" }),
      ]);

    const [todayAppointmentsList, reviewPatients, recentDiagnoses] = await Promise.all([
      Appointment.find({
        appointmentDate: { $gte: today, $lt: tomorrow },
        ...(clinicianDoctor ? { doctor: clinicianDoctor._id } : {}),
      })
        .sort({ appointmentDate: 1 })
        .limit(8)
        .populate("patient doctor", "firstName lastName fullName")
        .select("appointmentDate status reason patient doctor"),
      Patient.find({
        ...patientScope,
        updatedAt: { $gte: sevenDaysAgo },
      })
        .sort({ updatedAt: -1 })
        .limit(8)
        .select("firstName lastName registrationStatus updatedAt"),
      Diagnosis.find({ isDeleted: false })
        .sort({ updatedAt: -1 })
        .limit(8)
        .populate("patient doctor", "firstName lastName fullName")
        .select("title severity status updatedAt patient doctor"),
    ]);

    return res.json({
      success: true,
      report: {
        role: ROLES.CLINICIAN,
        cards: {
          myPatients,
          todaysAppointments,
          activeDiagnoses,
          severeCriticalDiagnoses,
          pendingReferrals,
          recentPatientUpdates: reviewPatients.length,
        },
        sections: {
          todaysAppointments: todayAppointmentsList,
          patientsNeedingReview: reviewPatients,
          recentDiagnosisUpdates: recentDiagnoses,
        },
      },
    });
  }

  const [
    todaysAppointments,
    pendingRegistrations,
    newPatientsToday,
    availableDoctors,
    cancelledAppointments,
  ] = await Promise.all([
    Appointment.countDocuments({ appointmentDate: { $gte: today, $lt: tomorrow } }),
    Patient.countDocuments({ isDeleted: false, registrationStatus: "pending" }),
    Patient.countDocuments({ isDeleted: false, createdAt: { $gte: today, $lt: tomorrow } }),
    Doctor.countDocuments({ isDeleted: false, status: "available" }),
    Appointment.countDocuments({
      appointmentDate: { $gte: today, $lt: tomorrow },
      status: "cancelled",
    }),
  ]);

  const [todayAppointmentsList, pendingRegistrationList, doctorSchedules] = await Promise.all([
    Appointment.find({ appointmentDate: { $gte: today, $lt: tomorrow } })
      .sort({ appointmentDate: 1 })
      .limit(10)
      .populate("patient doctor", "firstName lastName fullName")
      .select("appointmentDate status patient doctor"),
    Patient.find({ isDeleted: false, registrationStatus: "pending" })
      .sort({ createdAt: -1 })
      .limit(10)
      .select("firstName lastName phone createdAt"),
    Doctor.find({ isDeleted: false })
      .sort({ fullName: 1 })
      .limit(10)
      .select("fullName specialty status schedule"),
  ]);

  return res.json({
    success: true,
    report: {
      role: ROLES.RECEPTIONIST,
      cards: {
        todaysAppointments,
        pendingRegistrations,
        newPatientsToday,
        availableDoctors,
        cancelledAppointments,
      },
      sections: {
        todaysAppointments: todayAppointmentsList,
        pendingRegistrations: pendingRegistrationList,
        doctorSchedules,
      },
    },
  });
}

export { patientReport };

export async function diagnosesReport(_req, res) {
  const items = await Diagnosis.aggregate([{ $match: { isDeleted: false } }, { $group: { _id: { severity: "$severity", status: "$status" }, count: { $sum: 1 } } }]);
  res.json({ success: true, report: items });
}

export async function doctorWorkload(req, res) {
  const [doctor, patientCount, appointmentCount, diagnosisCount] = await Promise.all([
    Doctor.findById(req.params.id),
    Patient.countDocuments({ assignedDoctor: req.params.id, isDeleted: false }),
    Appointment.countDocuments({ doctor: req.params.id }),
    Diagnosis.countDocuments({ doctor: req.params.id, isDeleted: false }),
  ]);
  if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });
  res.json({ success: true, report: { doctor, patientCount, appointmentCount, diagnosisCount } });
}
