"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LEVELS } from "../../data/curriculum";
import { useAuth } from "../../lib/auth";
import { useProgress } from "../../lib/progress";
import { Card, CardBody, CardHeader, SectionTitle } from "../../components/ui";
import { formatDateId } from "../../lib/utils";

export default function ProfilePage() {
  const { user, loading, updateProfile, changePassword, logout } = useAuth();
  const { state, resetAll } = useProgress();
  const router = useRouter();
  const [name, setName] = useState("");
  const [target, setTarget] = useState(30);
  const [level, setLevel] = useState("A1");
  const [saved, setSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwError, setPwError] = useState("");
  const [pwSaved, setPwSaved] = useState(false);
  const [pwBusy, setPwBusy] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push("/auth/login");
    if (user) {
      setName(user.name);
      setTarget(user.dailyTargetMinutes);
      setLevel(user.level);
    }
  }, [loading, user, router]);

  if (loading) return <div className="mx-auto max-w-3xl px-4 py-12 text-center text-slate-500">Memuat profil…</div>;
  if (!user) return null;

  async function handleSave() {
    if (!user) return;
    await updateProfile({ name: name.trim() || user.name, dailyTargetMinutes: Math.max(5, Math.min(180, target)), level });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  async function handleChangePassword() {
    setPwError("");
    setPwSaved(false);
    if (newPassword.length < 6) {
      setPwError("Kata sandi baru minimal 6 karakter.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError("Konfirmasi kata sandi baru tidak sama.");
      return;
    }
    setPwBusy(true);
    const res = await changePassword(currentPassword, newPassword);
    setPwBusy(false);
    if (res.ok) {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPwSaved(true);
      setTimeout(() => setPwSaved(false), 4000);
    } else {
      setPwError(res.error || "Gagal mengganti kata sandi. Coba lagi.");
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <SectionTitle title="User Profile — Profil Saya" subtitle="Kelola nama, target belajar harian, dan level aktifmu." />

      <Card>
        <CardHeader title="Informasi Akun" />
        <CardBody className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-semibold text-slate-700">Nama lengkap</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold text-slate-700">Email</label>
            <input id="email" type="email" value={user.email} disabled className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500" />
            <p className="mt-1 text-xs text-slate-400">Email tidak bisa diubah.</p>
          </div>
          <div>
            <label htmlFor="target" className="mb-1 block text-sm font-semibold text-slate-700">
              Target belajar harian (menit)
            </label>
            <input
              id="target"
              type="number"
              min={5}
              max={180}
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label htmlFor="level" className="mb-1 block text-sm font-semibold text-slate-700">Level aktif</label>
            <select
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-brand"
            >
              {LEVELS.map((l) => (
                <option key={l.code} value={l.code}>{l.code} — {l.name} ({l.nameId})</option>
              ))}
            </select>
          </div>
          <p className="text-sm text-slate-500">
            Peran: <strong className="text-navy-700">{user.isAdmin ? "Admin" : "Siswa"}</strong> · Terdaftar sejak {formatDateId(user.createdAt)}
          </p>
          <button
            type="button"
            onClick={() => void handleSave()}
            className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600"
          >
            Simpan Perubahan
          </button>
          {saved && <p className="text-sm font-semibold text-emerald-600">Profil tersimpan.</p>}
        </CardBody>
      </Card>

      <Card className="mt-6">
        <CardHeader title="Statistik Saya" />
        <CardBody className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          <div>
            <p className="text-2xl font-extrabold text-navy-700">{Object.keys(state.completedChapters).length}</p>
            <p className="text-slate-500">Bab selesai</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-navy-700">{state.attempts.length}</p>
            <p className="text-slate-500">Kuis & ujian</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-navy-700">{state.certificates.length}</p>
            <p className="text-slate-500">Sertifikat</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-navy-700">{state.studyLog.reduce((n, e) => n + e.minutes, 0)} mnt</p>
            <p className="text-slate-500">Total belajar</p>
          </div>
        </CardBody>
      </Card>

      <Card className="mt-6">
        <CardHeader title="Ganti Kata Sandi" />
        <CardBody className="space-y-4">
          <div>
            <label htmlFor="current-password" className="mb-1 block text-sm font-semibold text-slate-700">Kata sandi lama</label>
            <input
              id="current-password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Kata sandi yang sekarang"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label htmlFor="new-password" className="mb-1 block text-sm font-semibold text-slate-700">Kata sandi baru</label>
            <input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label htmlFor="confirm-password" className="mb-1 block text-sm font-semibold text-slate-700">Ulangi kata sandi baru</label>
            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ketik ulang kata sandi baru"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
            />
          </div>
          {pwError && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{pwError}</p>}
          {pwSaved && <p className="text-sm font-semibold text-emerald-600">Kata sandi berhasil diganti.</p>}
          <button
            type="button"
            disabled={pwBusy || !currentPassword || !newPassword || !confirmPassword}
            onClick={() => void handleChangePassword()}
            className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600 disabled:opacity-50"
          >
            {pwBusy ? "Menyimpan…" : "Ganti Kata Sandi"}
          </button>
        </CardBody>
      </Card>

      <Card className="mt-6 border-red-200">
        <CardHeader title="Zona Berbahaya" />
        <CardBody className="space-y-3">
          <p className="text-sm text-slate-500">
            Menghapus seluruh progres belajar (bab selesai, nilai kuis, sertifikat, dan log belajar) untuk akun ini.
            Tindakan ini tidak bisa dibatalkan.
          </p>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="rounded-xl border border-red-300 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50"
            >
              Hapus Semua Progres
            </button>
          ) : (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => { resetAll(); setConfirmReset(false); }}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Ya, hapus semuanya
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-600"
              >
                Batal
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => void logout().then(() => router.push("/"))}
            className="block rounded-xl px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-100"
          >
            Keluar dari Akun
          </button>
        </CardBody>
      </Card>
    </div>
  );
}
