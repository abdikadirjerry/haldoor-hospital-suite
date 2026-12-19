"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarPlus, Building2, Stethoscope, ShieldCheck } from "lucide-react";
import { PublicNavbar } from "../components/PublicNavbar";
import { fetchPublicData, type Department, type HospitalStats, type PublicUser } from "../lib/hospitalApi";

export default function HomePage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [doctors, setDoctors] = useState<PublicUser[]>([]);
  const [stats, setStats] = useState<HospitalStats | null>(null);

  useEffect(() => {
    fetchPublicData().then((d) => {
      setDepartments(d.departments);
      setDoctors(d.doctors);
      setStats(d.stats);
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />

      <section className="bg-slate-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-600/20 px-4 py-1 text-xs font-bold text-teal-300">
            <ShieldCheck className="h-4 w-4" />
            24/7 Trusted Healthcare in Hargeisa
          </span>
          <h1 className="mt-5 max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">
            Compassionate care, modern specialists, seamless booking.
          </h1>
          <p className="mt-4 max-w-xl text-base text-slate-300">
            Book appointments online, access your patient portal, and connect directly with Haldoor Hospital specialists across Cardiology, Pediatrics, and Internal Medicine.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700"
            >
              <CalendarPlus className="h-4 w-4" />
              Book Appointment
            </Link>
            <Link
              href="/login"
              className="rounded-xl border border-white/25 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              Portal Login
            </Link>
          </div>
          {stats && (
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-2xl font-black">{stats.totalDoctors}</p>
                <p className="text-xs text-slate-300">Specialists</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-2xl font-black">{stats.totalDepartments}</p>
                <p className="text-xs text-slate-300">Departments</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-2xl font-black">{stats.totalPatients}</p>
                <p className="text-xs text-slate-300">Patients</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-2xl font-black">24/7</p>
                <p className="text-xs text-slate-300">Emergency Care</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-14 px-6 py-16">
        <section>
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-teal-700" />
            <h2 className="text-2xl font-extrabold text-slate-900">Departments</h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map((d) => (
              <div key={d.departmentId} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <p className="text-xs font-bold uppercase text-teal-700">{d.floor}</p>
                <h3 className="mt-1 text-lg font-extrabold">{d.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{d.description}</p>
                <p className="mt-3 text-xs font-semibold text-slate-500">Lead: {d.headDoctor}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5 text-teal-700" />
            <h2 className="text-2xl font-extrabold text-slate-900">Our Doctors</h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {doctors.map((doc) => (
              <div key={doc.userId} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <h3 className="text-base font-extrabold">{doc.fullName}</h3>
                <p className="text-sm font-semibold text-teal-700">{doc.specialty}</p>
                <p className="mt-1 text-xs text-slate-500">{doc.email}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
