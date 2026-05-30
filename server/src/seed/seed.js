import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDb } from "../config/db.js";
import { Appointment } from "../models/Appointment.js";
import { AuditLog } from "../models/AuditLog.js";
import { Diagnosis } from "../models/Diagnosis.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { Referral } from "../models/Referral.js";
import { User } from "../models/User.js";
import { ACTIONS, ROLES } from "../utils/permissions.js";

const hashPassword = (value) => bcrypt.hash(value, 12);

async function seed() {
  await connectDb();

  await Promise.all([
    User.deleteMany({}),
    Doctor.deleteMany({}),
    Patient.deleteMany({}),
    Diagnosis.deleteMany({}),
    Appointment.deleteMany({}),
    Referral.deleteMany({}),
    AuditLog.deleteMany({}),
  ]);

  const [adminHash, clinicianHash, receptionistHash] = await Promise.all([
    hashPassword("Admin123!"),
    hashPassword("Clinician123!"),
    hashPassword("Reception123!"),
  ]);

  const [admin, clinician, receptionist] = await User.create([
    {
      fullName: "Amina Caretrack",
      email: "admin@caretrack.com",
      passwordHash: adminHash,
      role: ROLES.ADMIN,
    },
    {
      fullName: "Dr. Kamol Hasan",
      email: "clinician@caretrack.com",
      passwordHash: clinicianHash,
      role: ROLES.CLINICIAN,
    },
    {
      fullName: "Lola Reception",
      email: "receptionist@caretrack.com",
      passwordHash: receptionistHash,
      role: ROLES.RECEPTIONIST,
    },
  ]);

  const schedule = [
    { dayOfWeek: "Monday", startTime: "09:00", endTime: "15:00" },
    { dayOfWeek: "Wednesday", startTime: "10:00", endTime: "16:00" },
    { dayOfWeek: "Friday", startTime: "09:00", endTime: "13:00" },
  ];

  const doctors = await Doctor.create([
    {
      fullName: "Dr. Sara Malik",
      specialty: "Cardiology",
      department: "Heart Care",
      phone: "+998901001001",
      email: "sara.malik@caretrack.com",
      schedule,
    },
    {
      fullName: "Dr. Bekzod Karimov",
      specialty: "Pulmonology",
      department: "Respiratory",
      phone: "+998901001002",
      email: "bekzod.karimov@caretrack.com",
      schedule,
    },
    {
      fullName: "Dr. Dilnoza Saidova",
      specialty: "Neurology",
      department: "Neuroscience",
      phone: "+998901001003",
      email: "dilnoza.saidova@caretrack.com",
      schedule,
    },
    {
      fullName: "Dr. Timur Lee",
      specialty: "Endocrinology",
      department: "Metabolic Health",
      phone: "+998901001004",
      email: "timur.lee@caretrack.com",
      schedule,
    },
    {
      fullName: "Dr. Madina Usmonova",
      specialty: "Family Medicine",
      department: "Primary Care",
      phone: "+998901001005",
      email: "madina.usmonova@caretrack.com",
      schedule,
      status: "on_leave",
    },
  ]);

  const patientRows = [
    ["Aziz", "Nazarov", "1992-04-12", "Male", 0, "approved", "Hypertension controlled with medication."],
    ["Madina", "Rakhimova", "1988-09-23", "Female", 1, "approved", "Asthma symptoms increase during spring."],
    ["Jasur", "Aliyev", "1976-11-03", "Male", 2, "approved", "Migraine history and sleep monitoring required."],
    ["Nodira", "Ismoilova", "2001-01-19", "Female", 3, "pending", "Initial diabetic risk screening requested."],
    ["Rustam", "Yuldashev", "1964-06-28", "Male", 0, "approved", "Follow-up after chest pain episode."],
    ["Sevara", "Tursunova", "1995-08-08", "Female", 4, "approved", "Annual checkup and vaccination review."],
    ["Oybek", "Hamidov", "1982-03-14", "Male", 1, "approved", "Chronic bronchitis observation."],
    ["Malika", "Qodirova", "1979-12-05", "Female", 3, "rejected", "Incomplete registration documents."],
    ["Anvar", "Sodiqov", "1958-05-17", "Male", 2, "approved", "Numbness assessment and referral review."],
    ["Zarina", "Murodova", "2010-10-21", "Female", 4, "pending", "New patient registration awaiting approval."],
  ];

  const patients = await Patient.create(
    patientRows.map(([firstName, lastName, dob, gender, doctorIndex, status, notes], index) => ({
      firstName,
      lastName,
      dateOfBirth: new Date(dob),
      gender,
      phone: `+9989010020${index}`,
      address: `${12 + index} Wellness Street, Tashkent`,
      emergencyContactName: `${firstName} contact`,
      emergencyContactPhone: `+9989010090${index}`,
      assignedDoctor: doctors[doctorIndex]._id,
      registrationStatus: status,
      registeredBy: receptionist._id,
      clinicalNotesSummary: notes,
    })),
  );

  const diagnoses = await Diagnosis.create([
    {
      patient: patients[0]._id,
      doctor: doctors[0]._id,
      icdCode: "I10",
      title: "Essential hypertension",
      description: "Consistent elevated blood pressure readings.",
      severity: "moderate",
      status: "chronic",
      diagnosedDate: new Date("2026-01-12"),
      notes: "Review medication adherence monthly.",
      createdBy: clinician._id,
      updatedBy: clinician._id,
    },
    {
      patient: patients[1]._id,
      doctor: doctors[1]._id,
      icdCode: "J45",
      title: "Asthma",
      description: "Recurring wheeze and night cough.",
      severity: "mild",
      status: "active",
      diagnosedDate: new Date("2026-02-02"),
      notes: "Carry rescue inhaler.",
      createdBy: clinician._id,
      updatedBy: clinician._id,
    },
    {
      patient: patients[4]._id,
      doctor: doctors[0]._id,
      icdCode: "I25",
      title: "Chronic ischemic heart disease",
      description: "Post episode cardiac risk monitoring.",
      severity: "severe",
      status: "active",
      diagnosedDate: new Date("2026-03-18"),
      notes: "Cardiology review in two weeks.",
      createdBy: clinician._id,
      updatedBy: clinician._id,
    },
    {
      patient: patients[8]._id,
      doctor: doctors[2]._id,
      icdCode: "G43",
      title: "Migraine",
      description: "Recurrent migraine with aura.",
      severity: "moderate",
      status: "active",
      diagnosedDate: new Date("2026-04-09"),
      notes: "Track triggers and sleep changes.",
      createdBy: clinician._id,
      updatedBy: clinician._id,
    },
  ]);

  await Appointment.create([
    {
      patient: patients[0]._id,
      doctor: doctors[0]._id,
      appointmentDate: new Date(),
      reason: "Blood pressure follow-up",
      status: "scheduled",
      createdBy: receptionist._id,
    },
    {
      patient: patients[1]._id,
      doctor: doctors[1]._id,
      appointmentDate: new Date(Date.now() + 86400000),
      reason: "Asthma review",
      status: "scheduled",
      createdBy: receptionist._id,
    },
    {
      patient: patients[4]._id,
      doctor: doctors[0]._id,
      appointmentDate: new Date(Date.now() - 86400000),
      reason: "Cardiology review",
      status: "completed",
      createdBy: receptionist._id,
    },
  ]);

  await Referral.create([
    {
      patient: patients[4]._id,
      fromDoctor: doctors[0]._id,
      toDepartment: "Cardiac Imaging",
      reason: "Echocardiogram and stress test review",
      priority: "urgent",
      status: "pending",
    },
    {
      patient: patients[8]._id,
      fromDoctor: doctors[2]._id,
      toDepartment: "Neurology Imaging",
      reason: "MRI review for persistent aura symptoms",
      priority: "normal",
      status: "accepted",
    },
  ]);

  await AuditLog.create({
    user: admin._id,
    action: ACTIONS.CREATE,
    entityType: "SeedData",
    description: `Seeded ${doctors.length} doctors, ${patients.length} patients, ${diagnoses.length} diagnoses`,
    ipAddress: "127.0.0.1",
  });

  console.log("Seed completed.");
  console.table([
    { role: "Admin", email: "admin@caretrack.com", password: "Admin123!" },
    { role: "Clinician", email: "clinician@caretrack.com", password: "Clinician123!" },
    { role: "Receptionist", email: "receptionist@caretrack.com", password: "Reception123!" },
  ]);
  await mongoose.connection.close();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});
