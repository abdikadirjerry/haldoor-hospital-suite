"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { DashboardShell } from "../../components/DashboardShell";
import {
  fetchAdminStats,
  fetchAdminUsers,
  fetchAppointments,
  getStoredUser,
  updateAppointmentStatus,
  type Appointment,
  type AppointmentStatus,
  type HospitalStats,
  type PublicUser,
} from "../../lib/hospitalApi";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<PublicUser | null>(null);
  const [stats, setStats] = useState<HospitalStats | null>(null);
  const [users, setUsers] = useState<PublicUser[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const load = useCallback(async () => {
    const [s, u, a] = await Promise.all([
      fetchAdminStats(),
      fetchAdminUsers(),
      fetchAppointments(),
    ]);
    setStats(s);
    setUsers(u);
    setAppointments(a);
  }, []);

  useEffect(() => {
    const current = getStoredUser();
    if (!current || current.role !== "ADMIN") {
      router.push("/login");
      return;
    }
    setUser(current);
    load();
  }, [router, load]);

  async function handleStatus(id: string, status: AppointmentStatus) {
    await updateAppointmentStatus(id, status);
    await load();
  }

  return (
    <DashboardShell user={user} title="Admin Overview">
      <div className="space-y-6">
        {stats && (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl bg-slate-900 p-5 text-white">
              <p className="text-xs uppercase text-slate-300">Total Appointments</p>
              <p className="mt-2 text-3xl font-black">{stats.totalAppointments}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs uppercase text-slate-500">Doctors</p>
              <p className="mt-2 text-3xl font-black text-teal-700">{stats.totalDoctors}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs uppercase text-slate-500">Patients</p>
              <p className="mt-2 text-3xl font-black text-slate-900">{stats.totalPatients}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs uppercase text-slate-500">Pending</p>
              <p className="mt-2 text-3xl font-black text-amber-600">{stats.pendingAppointments}</p>
            </div>
          </div>
        )}

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-base font-extrabold">All Appointments</h2>
          <table className="w-full text-left text-sm">
            <thead className="border-b text-xs uppercase text-slate-400">
              <tr>
                <th className="py-2">Patient</th>
                <th className="py-2">Doctor</th>
                <th className="py-2">Date</th>
                <th className="py-2">Status</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {appointments.map((a) => (
                <tr key={a.appointmentId}>
                  <td className="py-3 font-semibold">{a.patientName}</td>
                  <td className="py-3">{a.doctorName}</td>
                  <td className="py-3 text-xs">{a.appointmentDate} · {a.timeSlot}</td>
                  <td className="py-3"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold">{a.status}</span></td>
                  <td className="py-3 space-x-2">
                    {a.status === "PENDING" && (
                      <button onClick={() => handleStatus(a.appointmentId, "CONFIRMED")} className="rounded-lg bg-teal-700 px-2.5 py-1 text-xs font-bold text-white">Confirm</button>
                    )}
                    {a.status === "CONFIRMED" && (
                      <button onClick={() => handleStatus(a.appointmentId, "COMPLETED")} className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">Complete</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-3 text-base font-extrabold">Registered Users ({users.length})</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {users.map((u) => (
              <div key={u.userId} className="rounded-xl border border-slate-100 p-3 text-sm">
                <p className="font-bold">{u.fullName}</p>
                <p className="text-xs text-slate-500">{u.email}</p>
                <span className="mt-1 inline-block rounded bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800">{u.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
