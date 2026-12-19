import { Router } from "express";
import {
  findUserById,
  insertAppointment,
  listAppointments,
  saveAppointment,
} from "../config/database.js";
import {
  createAppointmentRecord,
  transitionAppointmentStatus,
} from "../engine/hospitalEngine.js";
import { requireAuth, requireRole, type AuthRequest } from "../middleware/requireAuth.js";
import type { AppointmentStatus } from "../types/hospital.js";

export const appointmentRouter = Router();

appointmentRouter.get("/", requireAuth, async (req: AuthRequest, res) => {
  const all = await listAppointments();
  const role = req.user?.role;
  const userId = req.user?.userId;

  if (role === "ADMIN") {
    res.json({ appointments: all });
    return;
  }
  if (role === "DOCTOR") {
    res.json({ appointments: all.filter((a) => a.doctorId === userId) });
    return;
  }
  res.json({ appointments: all.filter((a) => a.patientId === userId) });
});

appointmentRouter.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const patient = await findUserById(req.user!.userId);
    const doctor = await findUserById(String(req.body?.doctorId || ""));
    if (!patient) throw new Error("Patient account not found");
    if (!doctor || doctor.role !== "DOCTOR") throw new Error("Selected doctor not found");

    const apt = createAppointmentRecord({
      patient,
      doctor,
      department: String(req.body?.department || doctor.specialty || "General Medicine"),
      appointmentDate: String(req.body?.appointmentDate || ""),
      timeSlot: String(req.body?.timeSlot || "10:00 AM"),
      reason: String(req.body?.reason || ""),
    });
    await insertAppointment(apt);
    res.status(201).json({ appointment: apt });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Booking failed" });
  }
});

appointmentRouter.patch(
  "/:appointmentId/status",
  requireAuth,
  requireRole("ADMIN", "DOCTOR"),
  async (req: AuthRequest, res) => {
    try {
      const all = await listAppointments();
      const target = all.find((a) => a.appointmentId === req.params.appointmentId);
      if (!target) {
        res.status(404).json({ error: "Appointment not found" });
        return;
      }
      const updated = transitionAppointmentStatus(
        target,
        req.body?.status as AppointmentStatus,
        req.body?.notes
      );
      await saveAppointment(updated);
      res.json({ appointment: updated });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : "Update failed" });
    }
  }
);
