import { Router } from "express";
import {
  getStorageMode,
  listAppointments,
  listDepartments,
  listUsers,
} from "../config/database.js";
import { computeHospitalStats } from "../engine/hospitalEngine.js";
import { toPublicUser } from "../utils/auth.js";

export const publicRouter = Router();

publicRouter.get("/health", async (_req, res) => {
  const [users, departments, appointments] = await Promise.all([
    listUsers(),
    listDepartments(),
    listAppointments(),
  ]);
  res.json({
    status: "ok",
    service: "haldoor-hospital-api",
    storageMode: getStorageMode(),
    stats: computeHospitalStats(users, departments, appointments),
  });
});

publicRouter.get("/departments", async (_req, res) => {
  res.json({ departments: await listDepartments() });
});

publicRouter.get("/doctors", async (_req, res) => {
  const users = await listUsers();
  res.json({ doctors: users.filter((u) => u.role === "DOCTOR").map(toPublicUser) });
});
