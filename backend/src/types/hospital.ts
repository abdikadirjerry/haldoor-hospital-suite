export type UserRole = "ADMIN" | "DOCTOR" | "PATIENT";
export type AppointmentStatus = "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

export interface UserAccount {
  userId: string;
  fullName: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  specialty?: string;
  phone: string;
  createdAt: string;
}

export interface PublicUser {
  userId: string;
  fullName: string;
  email: string;
  role: UserRole;
  specialty?: string;
  phone: string;
}

export interface Department {
  departmentId: string;
  name: string;
  description: string;
  floor: string;
  headDoctor: string;
}

export interface Appointment {
  appointmentId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  appointmentDate: string;
  timeSlot: string;
  reason: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface HospitalStats {
  totalPatients: number;
  totalDoctors: number;
  totalDepartments: number;
  totalAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  completedAppointments: number;
}
