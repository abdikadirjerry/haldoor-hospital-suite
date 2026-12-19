import crypto from "node:crypto";
import type {
  Appointment,
  AppointmentStatus,
  Department,
  HospitalStats,
  UserAccount,
} from "../types/hospital.js";

const ALLOWED_STATUS_FLOW: Record<AppointmentStatus, AppointmentStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["COMPLETED", "CANCELLED"],
  COMPLETED: [],
  CANCELLED: [],
};

export function createAppointmentRecord(input: {
  patient: UserAccount;
  doctor: UserAccount;
  department: string;
  appointmentDate: string;
  timeSlot: string;
  reason: string;
}): Appointment {
  if (!input.appointmentDate.trim() || !input.timeSlot.trim()) {
    throw new Error("Appointment date and time slot are required");
  }
  if (!input.reason.trim()) {
    throw new Error("Please provide a brief reason for the visit");
  }
  return {
    appointmentId: `APT-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
    patientId: input.patient.userId,
    patientName: input.patient.fullName,
    doctorId: input.doctor.userId,
    doctorName: input.doctor.fullName,
    department: input.department.trim() || input.doctor.specialty || "General Medicine",
    appointmentDate: input.appointmentDate.trim(),
    timeSlot: input.timeSlot.trim(),
    reason: input.reason.trim(),
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };
}

export function transitionAppointmentStatus(
  appointment: Appointment,
  nextStatus: AppointmentStatus,
  notes?: string
): Appointment {
  const allowed = ALLOWED_STATUS_FLOW[appointment.status] || [];
  if (!allowed.includes(nextStatus)) {
    throw new Error(`Cannot change appointment from ${appointment.status} to ${nextStatus}`);
  }
  return {
    ...appointment,
    status: nextStatus,
    notes: notes !== undefined ? notes.trim() : appointment.notes,
  };
}

export function computeHospitalStats(
  users: UserAccount[],
  departments: Department[],
  appointments: Appointment[]
): HospitalStats {
  return {
    totalPatients: users.filter((u) => u.role === "PATIENT").length,
    totalDoctors: users.filter((u) => u.role === "DOCTOR").length,
    totalDepartments: departments.length,
    totalAppointments: appointments.length,
    pendingAppointments: appointments.filter((a) => a.status === "PENDING").length,
    confirmedAppointments: appointments.filter((a) => a.status === "CONFIRMED").length,
    completedAppointments: appointments.filter((a) => a.status === "COMPLETED").length,
  };
}
