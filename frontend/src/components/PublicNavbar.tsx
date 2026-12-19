"use client";

import Link from "next/link";
import { CalendarPlus, HeartPulse, LogIn, UserPlus } from "lucide-react";

export function PublicNavbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-black tracking-tight text-slate-900">
              Haldoor<span className="text-teal-700">Hospital</span>
            </p>
            <p className="text-[11px] font-medium uppercase tracking-widest text-slate-500">
              Care &amp; Excellence
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-3 text-sm font-semibold">
          <Link
            href="/book"
            className="hidden items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-white hover:bg-teal-800 sm:inline-flex"
          >
            <CalendarPlus className="h-4 w-4" />
            Book Appointment
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50"
          >
            <LogIn className="h-4 w-4" />
            Login
          </Link>
          <Link
            href="/register"
            className="hidden items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 sm:inline-flex"
          >
            <UserPlus className="h-4 w-4" />
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
