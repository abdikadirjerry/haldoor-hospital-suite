import test from "node:test";
import assert from "node:assert/strict";
import {
  computeHospitalStats,
  createAppointmentRecord,
  transitionAppointmentStatus,
} from "../src/engine/hospitalEngine.js";
import { hashPassword, verifyPassword } from "../src/utils/auth.js";

test("password hashing verifies correctly", () => {
  const hash = hashPassword("haldoor123");
  assert.equal(verifyPassword("haldoor123", hash), true);
  assert.equal(verifyPassword("wrong", hash), false);
});

test("appointment workflow transitions and computes hospital stats", () => {
  const patient = {
    userId: "P-1",
    fullName: "Test Patient",
    email: "p@test.com",
    passwordHash: "x",
    role: "PATIENT" as const,
    phone: "123",
    createdAt: new Date().toISOString(),
  };
  const doctor = {
    userId: "D-1",
    fullName: "Dr. Test",
    email: "d@test.com",
    passwordHash: "x",
    role: "DOCTOR" as const,
    specialty: "Cardiology",
    phone: "456",
    createdAt: new Date().toISOString(),
  };
  const apt = createAppointmentRecord({
    patient,
    doctor,
    department: "Cardiology",
    appointmentDate: "2026-12-25",
    timeSlot: "10:00 AM",
    reason: "Checkup",
  });
  assert.equal(apt.status, "PENDING");
  const confirmed = transitionAppointmentStatus(apt, "CONFIRMED");
  const completed = transitionAppointmentStatus(confirmed, "COMPLETED", "All clear");
  assert.equal(completed.status, "COMPLETED");
  assert.equal(completed.notes, "All clear");

  const stats = computeHospitalStats([patient, doctor], [], [completed]);
  assert.equal(stats.totalPatients, 1);
  assert.equal(stats.totalDoctors, 1);
  assert.equal(stats.completedAppointments, 1);
});
