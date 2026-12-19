"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DashboardShell } from "../../components/DashboardShell";
import {
  fetchAppointments,
  getStoredUser,
  type Appointment,
  type PublicUser,
} from "../../lib/hospitalApi";

export default function PatientDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<PublicUser | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const current = getStoredUser();
    if (!current || current.role !== "PATIENT") {
      router.push("/login");
      return;
    }
    setUser(current);
    fetchAppointments().then(setAppointments);
  }, [router]);

  return (
    <DashboardShell user={user} title="Patient Portal">
      <div className="mb-4 flex justify-end">
        <Link href="/book" className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white">
          + Book New Appointment
        </Link>
      </div>
      <div className="space-y-4">
        {appointments.map((a) => (
          <div key={a.appointmentId} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-base font-extrabold">{a.doctorName} ({a.department})</p>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{a.status}</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">{a.appointmentDate} · {a.timeSlot}</p>
            <p className="mt-2 text-sm text-slate-700">{a.reason}</p>
          </div>
        ))}
        {appointments.length === 0 && (
          <p className="text-sm text-slate-500">You have no appointments yet.</p>
        )}
      </div>
    </DashboardShell>
  );
}
