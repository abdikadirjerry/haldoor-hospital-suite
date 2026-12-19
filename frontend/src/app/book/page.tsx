"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PublicNavbar } from "../../components/PublicNavbar";
import {
  createAppointment,
  fetchPublicData,
  getStoredUser,
  type PublicUser,
} from "../../lib/hospitalApi";

export default function BookAppointmentPage() {
  const router = useRouter();
  const [doctors, setDoctors] = useState<PublicUser[]>([]);
  const [doctorId, setDoctorId] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("2026-12-28");
  const [timeSlot, setTimeSlot] = useState("10:00 AM");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchPublicData().then((d) => {
      setDoctors(d.doctors);
      if (d.doctors[0]) setDoctorId(d.doctors[0].userId);
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const user = getStoredUser();
    if (!user) {
      router.push("/login");
      return;
    }
    const doctor = doctors.find((d) => d.userId === doctorId);
    try {
      await createAppointment({
        doctorId,
        department: doctor?.specialty || "General Medicine",
        appointmentDate,
        timeSlot,
        reason,
      });
      setMessage("Appointment booked successfully!");
      setReason("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Booking failed");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />
      <div className="mx-auto max-w-lg px-6 py-12">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
          <h1 className="text-2xl font-extrabold text-slate-900">Book Appointment</h1>
          {message && <p className="rounded-xl bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800">{message}</p>}
          <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm">
            {doctors.map((d) => (
              <option key={d.userId} value={d.userId}>{d.fullName} — {d.specialty}</option>
            ))}
          </select>
          <input type="date" value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm">
            <option>09:00 AM</option>
            <option>10:00 AM</option>
            <option>11:30 AM</option>
            <option>02:30 PM</option>
            <option>04:00 PM</option>
          </select>
          <textarea required placeholder="Reason for visit" value={reason} onChange={(e) => setReason(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" rows={3} />
          <button type="submit" className="w-full rounded-xl bg-teal-700 py-2.5 text-sm font-bold text-white hover:bg-teal-800">
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}
