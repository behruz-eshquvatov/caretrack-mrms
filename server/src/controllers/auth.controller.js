import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import nodemailer from "nodemailer";
import { User } from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { ACTIONS, ROLES } from "../utils/permissions.js";
import { writeAudit } from "../middleware/audit.middleware.js";

const publicUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  role: user.role,
  isActive: user.isActive,
});

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email || "").toLowerCase() }).select("+passwordHash");
  const valid = user ? await bcrypt.compare(password || "", user.passwordHash) : false;
  if (!valid || !user.isActive) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }
  req.user = user;
  await writeAudit({ req, action: ACTIONS.LOGIN, entityType: "User", entityId: user._id, description: "User logged in" });
  res.json({ success: true, token: generateToken(user), user: publicUser(user) });
}

export async function register(req, res) {
  const fullName = String(req.body.fullName || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  const role = String(req.body.role || "");

  if (!fullName || !email) {
    return res.status(400).json({ success: false, message: "Name and email are required" });
  }
  if (!Object.values(ROLES).includes(role)) {
    return res.status(400).json({ success: false, message: "Select a valid role" });
  }
  if (password.length < 8) {
    return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
  }
  if (await User.exists({ email })) {
    return res.status(409).json({ success: false, message: "An account already uses this email" });
  }

  const user = await User.create({
    fullName,
    email,
    role,
    passwordHash: await bcrypt.hash(password, 10),
  });
  await writeAudit({
    req,
    action: ACTIONS.CREATE,
    entityType: "User",
    entityId: user._id,
    description: `Self-registered user ${email}`,
  });
  res.status(201).json({ success: true, user: publicUser(user) });
}

export async function logout(req, res) {
  await writeAudit({ req, action: ACTIONS.LOGOUT, entityType: "User", entityId: req.user._id, description: "User logged out" });
  res.json({ success: true, message: "Logged out" });
}

export async function me(req, res) {
  res.json({ success: true, user: publicUser(req.user) });
}

const resetMailTransport = () => {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) return null;
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
};

const makeTemporaryPassword = () => `${randomBytes(6).toString("base64url")}aA1!`;

export async function forgotPassword(req, res) {
  const email = String(req.body.email || "").trim().toLowerCase();
  if (!email) return res.status(400).json({ success: false, message: "Email is required" });

  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user || !user.isActive) {
    return res.json({
      success: true,
      message: "If that account exists, a temporary password has been sent.",
    });
  }

  const temporaryPassword = makeTemporaryPassword();
  const passwordHash = await bcrypt.hash(temporaryPassword, 10);

  const transport = resetMailTransport();
  if (transport) {
    await transport.sendMail({
      from: process.env.MAIL_FROM || `CareTrack <${process.env.GMAIL_USER}>`,
      to: user.email,
      subject: "Your CareTrack temporary password",
      text: `Your temporary CareTrack password is ${temporaryPassword}\n\nLog in and change it after you regain access.`,
    });
    user.passwordHash = passwordHash;
    await user.save();
    return res.json({
      success: true,
      message: "A temporary password has been sent to your email.",
    });
  }

  if (process.env.NODE_ENV !== "production") {
    user.passwordHash = passwordHash;
    await user.save();
    console.log(`Temporary password for ${user.email}: ${temporaryPassword}`);
    return res.json({
      success: true,
      message: "Email is not configured. Use this development temporary password.",
      temporaryPassword,
    });
  }

  res.status(503).json({ success: false, message: "Password reset email is not configured" });
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  if (!newPassword || newPassword.length < 8) {
    return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
  }
  const user = await User.findById(req.user._id).select("+passwordHash");
  const valid = await bcrypt.compare(currentPassword || "", user.passwordHash);
  if (!valid) return res.status(400).json({ success: false, message: "Current password is incorrect" });
  user.passwordHash = await bcrypt.hash(newPassword, 10);
  await user.save();
  await writeAudit({ req, action: ACTIONS.UPDATE, entityType: "User", entityId: user._id, description: "Password changed" });
  res.json({ success: true, message: "Password changed" });
}
