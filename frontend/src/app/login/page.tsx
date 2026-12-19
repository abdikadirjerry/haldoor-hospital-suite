"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PublicNavbar } from "../../components/PublicNavbar";
import { loginRequest, saveSession } from "../../lib/hospitalApi";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const { token, user } = await loginRequest(email, password);
      saveSession(token, user);
      if (user.role === "ADMIN") router.push("/admin");
      else if (user.role === "DOCTOR") router.push("/doctor");
      else router.push("/patient");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />
      <div className="mx-auto max-w-md px-6 py-16">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
          <h1 className="text-2xl font-extrabold text-slate-900">Portal Login</h1>
          <p className="text-xs text-slate-500">
            Demo: admin@haldoor.org / amina@haldoor.org / patient@haldoor.org (password: haldoor123)
          </p>
          {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{error}</p>}
          <input type="email" required placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          <input type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          <button type="submit" className="w-full rounded-xl bg-teal-700 py-2.5 text-sm font-bold text-white hover:bg-teal-800">
            Sign In
          </button>
          <p className="text-center text-xs text-slate-600">
            New patient? <Link href="/register" className="font-bold text-teal-700">Create account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
