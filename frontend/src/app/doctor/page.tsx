"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { DashboardShell } from "../../components/DashboardShell";
import {
  fetchAppointments,
  getStoredUser,
  updateAppointmentStatus,
  type Appointment,
  type PublicUser,
} from "../../lib/hospitalApi";

export default function DoctorDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<PublicUser | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const load = useCallback(async () => {
    setAppointments(await fetchAppointments());
  }, []);

  useEffect(() => {
    const current = getStoredUser();
    if (!current || current.role !== "DOCTOR") {
      router.push("/login");
      return;
    }
    setUser(current);
    load();
  }, [router, load]);

  return (
    <DashboardShell user={user} title="Doctor Console">
      <div className="space-y-4">
        {appointments.map((a) => (
          <div key={a.appointmentId} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-base font-extrabold">{a.patientName}</p>
                <p className="text-xs text-slate-500">{a.appointmentDate} · {a.timeSlot}</p>
              </div>
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">{a.status}</span>
            </div>
            <p className="mt-2 text-sm text-slate-700">Reason: {a.reason}</p>
            <div className="mt-3 space-x-2">
              {a.status === "PENDING" && (
                <button
                  onClick={async () => {
                    await updateAppointmentStatus(a.appointmentId, "CONFIRMED");
                    await load();
                  }}
                  className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-bold text-white"
                >
                  Confirm Visit
                </button>
              )}
              {a.status === "CONFIRMED" && (
                <button
                  onClick={async () => {
                    await updateAppointmentStatus(a.appointmentId, "COMPLETED", "Consultation completed");
                    await load();
                  }}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white"
                >
                  Mark Completed
                </button>
              )}
            </div>
          </div>
        ))}
        {appointments.length === 0 && (
          <p className="text-sm text-slate-500">No appointments assigned yet.</p>
        )}
      </div>
    </DashboardShell>
  );
}
