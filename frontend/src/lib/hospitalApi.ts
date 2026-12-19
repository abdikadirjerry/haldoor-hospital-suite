export type UserRole = "ADMIN" | "DOCTOR" | "PATIENT";
export type AppointmentStatus = "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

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

const API = process.env.NEXT_PUBLIC_HOSPITAL_API_URL || "http://127.0.0.1:4185";

export function getStoredToken(): string {
  return typeof window !== "undefined" ? localStorage.getItem("haldoor_token") || "" : "";
}

export function getStoredUser(): PublicUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("haldoor_user");
  try {
    return raw ? (JSON.parse(raw) as PublicUser) : null;
  } catch {
    return null;
  }
}

export function saveSession(token: string, user: PublicUser) {
  localStorage.setItem("haldoor_token", token);
  localStorage.setItem("haldoor_user", JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem("haldoor_token");
  localStorage.removeItem("haldoor_user");
}

function authHeaders() {
  const token = getStoredToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function fetchPublicData() {
  const [healthRes, deptRes, docRes] = await Promise.all([
    fetch(`${API}/api/hospital/public/health`, { cache: "no-store" }),
    fetch(`${API}/api/hospital/public/departments`, { cache: "no-store" }),
    fetch(`${API}/api/hospital/public/doctors`, { cache: "no-store" }),
  ]);
  const [health, deptData, docData] = await Promise.all([
    healthRes.json(),
    deptRes.json(),
    docRes.json(),
  ]);
  return {
    storageMode: health.storageMode as string,
    stats: health.stats as HospitalStats,
    departments: (deptData.departments || []) as Department[],
    doctors: (docData.doctors || []) as PublicUser[],
  };
}

export async function loginRequest(email: string, password: string) {
  const res = await fetch(`${API}/api/hospital/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Login failed");
  return data as { token: string; user: PublicUser };
}

export async function registerRequest(input: {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  role: UserRole;
  specialty?: string;
}) {
  const res = await fetch(`${API}/api/hospital/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Registration failed");
  return data as { token: string; user: PublicUser };
}

export async function fetchAppointments(): Promise<Appointment[]> {
  const res = await fetch(`${API}/api/hospital/appointments`, {
    headers: authHeaders(),
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load appointments");
  return data.appointments || [];
}

export async function createAppointment(input: {
  doctorId: string;
  department: string;
  appointmentDate: string;
  timeSlot: string;
  reason: string;
}) {
  const res = await fetch(`${API}/api/hospital/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(input),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to book appointment");
  return data.appointment as Appointment;
}

export async function updateAppointmentStatus(
  appointmentId: string,
  status: AppointmentStatus,
  notes?: string
) {
  const res = await fetch(`${API}/api/hospital/appointments/${appointmentId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ status, notes }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update appointment");
  return data.appointment as Appointment;
}

export async function fetchAdminStats(): Promise<HospitalStats> {
  const res = await fetch(`${API}/api/hospital/admin/stats`, {
    headers: authHeaders(),
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load stats");
  return data.stats;
}

export async function fetchAdminUsers(): Promise<PublicUser[]> {
  const res = await fetch(`${API}/api/hospital/admin/users`, {
    headers: authHeaders(),
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to load users");
  return data.users || [];
}
