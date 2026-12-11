"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, TriangleAlert } from "lucide-react";
import { useAuth } from "../../../lib/auth";
import { getSupabase, isSupabaseConfigured } from "../../../lib/supabase";

type State = "checking" | "ready" | "invalid";

export default function ResetPasswordPage() {
  const { updatePassword } = useAuth();
  const router = useRouter();
  const [state, setState] = useState<State>("checking");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Tautan dari email membawa sesi pemulihan di URL. Tunggu sesi itu
  // terbentuk; bila tidak ada, tautan dianggap kedaluwarsa/tidak valid.
  useEffect(() => {
    if (!isSupabaseConfigured) {
      setState("invalid");
      return;
    }
    const supabase = getSupabase();
    if (!supabase) {
      setState("invalid");
      return;
    }
    let settled = false;
    const markReady = () => {
      if (!settled) {
        settled = true;
        setState("ready");
      }
    };
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if ((event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") && session) markReady();
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) markReady();
    });
    const timer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        setState("invalid");
      }
    }, 4000);
    return () => {
      window.clearTimeout(timer);
      sub.subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }
    if (password !== confirm) {
      setError("Konfirmasi kata sandi tidak sama.");
      return;
    }
    setBusy(true);
    const res = await updatePassword(password);
    setBusy(false);
    if (res.ok) router.push("/dashboard");
    else setError(res.error || "Gagal memperbarui kata sandi. Coba lagi.");
  }

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-700 text-white">
          <GraduationCap className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-navy-700">Atur Kata Sandi Baru</h1>

        {state === "checking" && <p className="mt-4 text-sm text-slate-500">Memeriksa tautan…</p>}

        {state === "invalid" && (
          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3 rounded-xl bg-amber-50 px-4 py-4 text-sm leading-relaxed text-amber-800">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                Tautan reset ini tidak valid atau sudah kedaluwarsa. Minta tautan baru, lalu buka dari email
                yang paling terakhir.
              </p>
            </div>
            <Link
              href="/auth/forgot-password"
              className="block w-full rounded-xl bg-navy-700 py-3.5 text-center text-sm font-bold text-white transition hover:bg-navy-600"
            >
              Minta Tautan Baru
            </Link>
            <p className="text-center text-sm text-slate-500">
              Sudah ingat?{" "}
              <Link href="/auth/login" className="font-semibold text-brand hover:underline">
                Masuk
              </Link>
            </p>
          </div>
        )}

        {state === "ready" && (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <p className="text-sm text-slate-500">Buat kata sandi baru untuk akunmu (minimal 6 karakter).</p>
            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-semibold text-slate-700">
                Kata sandi baru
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
            <div>
              <label htmlFor="confirm" className="mb-1 block text-sm font-semibold text-slate-700">
                Ulangi kata sandi baru
              </label>
              <input
                id="confirm"
                type="password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Ketik ulang kata sandi baru"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
              />
            </div>
            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-navy-700 py-3.5 text-sm font-bold text-white transition hover:bg-navy-600 disabled:opacity-50"
            >
              {busy ? "Menyimpan…" : "Simpan Kata Sandi Baru"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
