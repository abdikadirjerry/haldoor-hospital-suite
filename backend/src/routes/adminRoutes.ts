import { Router } from "express";
import { listAppointments, listDepartments, listUsers } from "../config/database.js";
import { computeHospitalStats } from "../engine/hospitalEngine.js";
import { requireAuth, requireRole } from "../middleware/requireAuth.js";
import { toPublicUser } from "../utils/auth.js";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("ADMIN"));

adminRouter.get("/stats", async (_req, res) => {
  const [users, departments, appointments] = await Promise.all([
    listUsers(),
    listDepartments(),
    listAppointments(),
  ]);
  res.json({ stats: computeHospitalStats(users, departments, appointments) });
});

adminRouter.get("/users", async (_req, res) => {
  const users = await listUsers();
  res.json({ users: users.map(toPublicUser) });
});
