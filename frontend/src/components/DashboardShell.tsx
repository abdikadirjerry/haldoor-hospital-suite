"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarCheck,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Stethoscope,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { clearSession, type PublicUser, type UserRole } from "../lib/hospitalApi";

const ROLE_NAV: Record<UserRole, Array<{ href: string; label: string; icon: LucideIcon }>> = {
  ADMIN: [
    { href: "/admin", label: "Admin Dashboard", icon: ShieldCheck },
    { href: "/book", label: "Book Appointment", icon: CalendarCheck },
    { href: "/", label: "Public Website", icon: LayoutDashboard },
  ],
  DOCTOR: [
    { href: "/doctor", label: "Doctor Console", icon: Stethoscope },
    { href: "/", label: "Public Website", icon: LayoutDashboard },
  ],
  PATIENT: [
    { href: "/patient", label: "My Appointments", icon: UserRound },
    { href: "/book", label: "New Appointment", icon: CalendarCheck },
    { href: "/", label: "Public Website", icon: LayoutDashboard },
  ],
};

export function DashboardShell({
  user,
  title,
  children,
}: {
  user: PublicUser | null;
  title: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const links = user ? ROLE_NAV[user.role] : ROLE_NAV.PATIENT;

  function handleLogout() {
    clearSession();
    router.push("/login");
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <aside className="hidden w-64 flex-col bg-slate-900 text-slate-100 md:flex">
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div>
            <p className="text-base font-extrabold">Haldoor Hospital</p>
            <p className="text-[11px] uppercase tracking-widest text-teal-300">
              {user?.role || "PORTAL"}
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 px-3 py-5">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-teal-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-rose-600 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">{title}</h1>
            <p className="text-xs text-slate-500">
              Signed in as {user?.fullName || "Guest"} ({user?.email || ""})
            </p>
          </div>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
            {user?.role}
          </span>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
