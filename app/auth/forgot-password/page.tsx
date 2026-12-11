"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, MailCheck } from "lucide-react";
import { useAuth } from "../../../lib/auth";

export default function ForgotPasswordPage() {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await requestPasswordReset(email);
    setBusy(false);
    if (res.ok) setSent(true);
    else setError(res.error || "Gagal mengirim tautan reset. Coba lagi.");
  }

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-700 text-white">
          <GraduationCap className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-navy-700">Lupa Kata Sandi</h1>
        <p className="mt-1 text-sm text-slate-500">
          Ingat kata sandimu?{" "}
          <Link href="/auth/login" className="font-semibold text-brand hover:underline">
            Masuk
          </Link>
        </p>

        {sent ? (
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-emerald-50 px-4 py-4 text-sm leading-relaxed text-emerald-800">
            <MailCheck className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              Jika email <strong>{email.trim().toLowerCase()}</strong> terdaftar, tautan untuk mengatur kata sandi
              baru sudah dikirim ke inbox kamu. Periksa juga folder spam. Tautan berlaku terbatas — gunakan segera.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <p className="text-sm text-slate-500">
              Isi email yang kamu pakai saat mendaftar, kami kirim tautan untuk mengatur kata sandi baru.
            </p>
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
            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-navy-700 py-3.5 text-sm font-bold text-white transition hover:bg-navy-600 disabled:opacity-50"
            >
              {busy ? "Mengirim…" : "Kirim Tautan Reset"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
