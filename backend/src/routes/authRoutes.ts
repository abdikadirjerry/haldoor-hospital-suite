import crypto from "node:crypto";
import { Router } from "express";
import { findUserByEmail, insertUser } from "../config/database.js";
import { hashPassword, signToken, toPublicUser, verifyPassword } from "../utils/auth.js";
import { requireAuth, type AuthRequest } from "../middleware/requireAuth.js";
import type { UserRole } from "../types/hospital.js";

export const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  const fullName = String(req.body?.fullName || "").trim();
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  const phone = String(req.body?.phone || "+252 63 000 0000").trim();
  const requestedRole = String(req.body?.role || "PATIENT").toUpperCase();
  const role: UserRole =
    requestedRole === "DOCTOR" || requestedRole === "ADMIN" ? requestedRole : "PATIENT";

  if (!fullName || !email || password.length < 6) {
    res.status(400).json({ error: "Full name, valid email, and password (min 6 chars) required" });
    return;
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    res.status(409).json({ error: "An account with this email already exists" });
    return;
  }

  const user = {
    userId: `USR-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
    fullName,
    email,
    passwordHash: hashPassword(password),
    role,
    specialty: role === "DOCTOR" ? String(req.body?.specialty || "General Medicine").trim() : undefined,
    phone,
    createdAt: new Date().toISOString(),
  };

  await insertUser(user);
  const token = signToken(user);
  res.status(201).json({ token, user: toPublicUser(user) });
});

authRouter.post("/login", async (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  const user = await findUserByEmail(email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }
  const token = signToken(user);
  res.json({ token, user: toPublicUser(user) });
});

authRouter.get("/me", requireAuth, async (req: AuthRequest, res) => {
  const user = req.user ? await findUserByEmail(req.user.email) : null;
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json({ user: toPublicUser(user) });
});
