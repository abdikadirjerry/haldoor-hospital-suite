"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PublicNavbar } from "../../components/PublicNavbar";
import { registerRequest, saveSession, type UserRole } from "../../lib/hospitalApi";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("PATIENT");
  const [specialty, setSpecialty] = useState("General Medicine");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const { token, user } = await registerRequest({
        fullName,
        email,
        phone,
        password,
        role,
        specialty: role === "DOCTOR" ? specialty : undefined,
      });
      saveSession(token, user);
      if (user.role === "ADMIN") router.push("/admin");
      else if (user.role === "DOCTOR") router.push("/doctor");
      else router.push("/patient");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />
      <div className="mx-auto max-w-md px-6 py-12">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
          <h1 className="text-2xl font-extrabold text-slate-900">Create Account</h1>
          {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{error}</p>}
          <input required placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          <input required type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          <input placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          <input required type="password" minLength={6} placeholder="Password (min 6 chars)" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          <select value={role} onChange={(e) => setRole(e.target.value as UserRole)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm">
            <option value="PATIENT">Patient</option>
            <option value="DOCTOR">Doctor</option>
            <option value="ADMIN">Admin</option>
          </select>
          {role === "DOCTOR" && (
            <input placeholder="Specialty (e.g., Cardiology)" value={specialty} onChange={(e) => setSpecialty(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          )}
          <button type="submit" className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-bold text-white hover:bg-slate-800">
            Register
          </button>
          <p className="text-center text-xs text-slate-600">
            Already registered? <Link href="/login" className="font-bold text-teal-700">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
