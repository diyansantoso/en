"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, Info } from "lucide-react";
import { useAuth } from "../../../lib/auth";

export default function RegisterPage() {
  const { register, isDemo } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await register(name, email, password);
    setBusy(false);
    if (res.ok) router.push("/dashboard");
    else setError(res.error || "Pendaftaran gagal. Coba lagi.");
  }

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-700 text-white">
          <GraduationCap className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-navy-700">Buat akun gratis</h1>
        <p className="mt-1 text-sm text-slate-500">
          Sudah punya akun?{" "}
          <Link href="/auth/login" className="font-semibold text-brand hover:underline">
            Masuk di sini
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-semibold text-slate-700">
              Nama lengkap
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama kamu"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold text-slate-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-semibold text-slate-700">
              Kata sandi
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
            />
          </div>
          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-brand py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-50"
          >
            {busy ? "Memproses…" : "Daftar & Mulai Belajar"}
          </button>
        </form>

        {isDemo && (
          <div className="mt-5 flex items-start gap-2 rounded-xl bg-sky-50 px-4 py-3 text-xs leading-relaxed text-sky-800">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              <strong>Mode demo:</strong> akun tersimpan di browser ini saja (localStorage).
              Hubungkan Supabase di <code className="font-semibold">.env.local</code> untuk akun sungguhan (lihat README).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
