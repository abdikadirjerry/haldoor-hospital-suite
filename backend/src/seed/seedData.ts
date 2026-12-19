import { hashPassword } from "../utils/auth.js";
import type { Appointment, Department, UserAccount } from "../types/hospital.js";

export function createSeedUsers(): UserAccount[] {
  const now = new Date().toISOString();
  const demoPass = hashPassword("haldoor123");
  return [
    {
      userId: "USR-ADMIN",
      fullName: "Admin Haldoor",
      email: "admin@haldoor.org",
      passwordHash: demoPass,
      role: "ADMIN",
      phone: "+252 63 400 0001",
      createdAt: now,
    },
    {
      userId: "USR-DOC-1",
      fullName: "Dr. Amina Warsame",
      email: "amina@haldoor.org",
      passwordHash: demoPass,
      role: "DOCTOR",
      specialty: "Cardiology",
      phone: "+252 63 400 0101",
      createdAt: now,
    },
    {
      userId: "USR-DOC-2",
      fullName: "Dr. Mohamed Jama",
      email: "mohamed@haldoor.org",
      passwordHash: demoPass,
      role: "DOCTOR",
      specialty: "Pediatrics",
      phone: "+252 63 400 0102",
      createdAt: now,
    },
    {
      userId: "USR-DOC-3",
      fullName: "Dr. Hodan Farah",
      email: "hodan@haldoor.org",
      passwordHash: demoPass,
      role: "DOCTOR",
      specialty: "Internal Medicine",
      phone: "+252 63 400 0103",
      createdAt: now,
    },
    {
      userId: "USR-PAT-1",
      fullName: "Abdikadir Ali",
      email: "patient@haldoor.org",
      passwordHash: demoPass,
      role: "PATIENT",
      phone: "+252 63 411 2233",
      createdAt: now,
    },
  ];
}

export function createSeedDepartments(): Department[] {
  return [
    {
      departmentId: "DEP-CARD",
      name: "Cardiology",
      description: "Comprehensive heart diagnostics, ECG monitoring, and preventive cardiac care.",
      floor: "Floor 2",
      headDoctor: "Dr. Amina Warsame",
    },
    {
      departmentId: "DEP-PED",
      name: "Pediatrics",
      description: "Specialized healthcare for infants, children, and adolescents.",
      floor: "Floor 1",
      headDoctor: "Dr. Mohamed Jama",
    },
    {
      departmentId: "DEP-INT",
      name: "Internal Medicine",
      description: "Primary adult care, chronic disease management, and full checkups.",
      floor: "Floor 3",
      headDoctor: "Dr. Hodan Farah",
    },
    {
      departmentId: "DEP-ER",
      name: "Emergency Care",
      description: "24/7 rapid triage, trauma support, and urgent stabilization.",
      floor: "Ground Floor",
      headDoctor: "Dr. Hodan Farah",
    },
  ];
}

export function createSeedAppointments(): Appointment[] {
  const now = new Date().toISOString();
  return [
    {
      appointmentId: "APT-1001",
      patientId: "USR-PAT-1",
      patientName: "Abdikadir Ali",
      doctorId: "USR-DOC-1",
      doctorName: "Dr. Amina Warsame",
      department: "Cardiology",
      appointmentDate: "2026-12-22",
      timeSlot: "10:00 AM",
      reason: "Routine blood pressure and ECG review",
      status: "CONFIRMED",
      createdAt: now,
    },
    {
      appointmentId: "APT-1002",
      patientId: "USR-PAT-1",
      patientName: "Abdikadir Ali",
      doctorId: "USR-DOC-3",
      doctorName: "Dr. Hodan Farah",
      department: "Internal Medicine",
      appointmentDate: "2026-12-26",
      timeSlot: "02:30 PM",
      reason: "Annual physical checkup",
      status: "PENDING",
      createdAt: now,
    },
  ];
}
