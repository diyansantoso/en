"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, Info } from "lucide-react";
import { useAuth } from "../../../lib/auth";

export default function LoginPage() {
  const { login, isDemo } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await login(email, password);
    setBusy(false);
    if (res.ok) router.push("/dashboard");
    else setError(res.error || "Gagal masuk. Coba lagi.");
  }

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-700 text-white">
          <GraduationCap className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-navy-700">Masuk ke English Mastery</h1>
        <p className="mt-1 text-sm text-slate-500">
          Belum punya akun?{" "}
          <Link href="/auth/register" className="font-semibold text-brand hover:underline">
            Daftar gratis
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
            <p className="mt-1.5 text-right">
              <Link href="/auth/forgot-password" className="text-sm font-semibold text-brand hover:underline">
                Lupa kata sandi?
              </Link>
            </p>
          </div>
          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-navy-700 py-3.5 text-sm font-bold text-white transition hover:bg-navy-600 disabled:opacity-50"
          >
            {busy ? "Memproses…" : "Masuk"}
          </button>
        </form>

        {isDemo && (
          <div className="mt-5 flex items-start gap-2 rounded-xl bg-sky-50 px-4 py-3 text-xs leading-relaxed text-sky-800">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              <strong>Mode demo:</strong> akun tersimpan di browser ini saja. Akun contoh — siswa:{" "}
              <code className="font-semibold">siswa@demo.id</code> / <code className="font-semibold">demo123</code>;
              admin: <code className="font-semibold">admin@englishmastery.id</code> /{" "}
              <code className="font-semibold">admin123</code>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
