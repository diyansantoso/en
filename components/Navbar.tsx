"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GraduationCap, Menu, X, LogOut, LayoutDashboard, BookOpen, ShieldCheck, User } from "lucide-react";
import { useAuth } from "../lib/auth";
import { isSupabaseConfigured } from "../lib/supabase";
import { cx } from "../lib/utils";

const NAV_LINKS = [
  { href: "/jalur", label: "Jalur Umur" },
  { href: "/levels", label: "Level Belajar" },
  { href: "/kosakata", label: "Hafalan Harian" },
  { href: "/kalimat-harian", label: "Kalimat Harian" },
  { href: "/vocabulary", label: "Kosakata" },
  { href: "/grammar", label: "Grammar" },
  { href: "/listening", label: "Listening" },
  { href: "/speaking", label: "Speaking" },
  { href: "/progress", label: "Progres" },
  { href: "/certificates", label: "Sertifikat" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  // Tutup menu mobile setiap pindah halaman.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-700 text-white">
            <GraduationCap className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold text-navy-700">English Mastery</span>
            <span className="hidden text-[11px] font-semibold tracking-wide text-slate-400 sm:block">LEARN ENGLISH A1 TO C2</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 min-[1440px]:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cx(
                "whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-semibold transition",
                pathname === l.href || pathname.startsWith(l.href + "/")
                  ? "bg-brand-light text-brand-dark"
                  : "text-slate-600 hover:bg-slate-100 hover:text-navy-700"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="hidden items-center gap-1.5 rounded-xl bg-navy-700 px-3.5 py-2 text-sm font-bold text-white transition hover:bg-navy-600 sm:inline-flex"
              >
                <LayoutDashboard className="h-4 w-4" /> Dashboard
              </Link>
              <Link
                href="/profile"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                title={user.name}
              >
                <User className="h-4 w-4" />
                <span className="hidden max-w-[7rem] truncate md:inline">{user.name}</span>
              </Link>
              {user.isAdmin && (
                <Link
                  href="/admin"
                  className="hidden items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-bold text-amber-700 transition hover:bg-amber-100 sm:inline-flex"
                >
                  <ShieldCheck className="h-4 w-4" /> Admin
                </Link>
              )}
              <button
                type="button"
                onClick={() => void logout()}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                title="Keluar"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="hidden rounded-xl px-3.5 py-2 text-sm font-bold text-navy-700 transition hover:bg-slate-100 sm:block"
              >
                Masuk
              </Link>
              <Link
                href="/auth/register"
                className="rounded-xl bg-brand px-3.5 py-2 text-sm font-bold text-white transition hover:bg-brand-dark"
              >
                <span className="sm:hidden">Daftar</span>
                <span className="hidden sm:inline">Daftar Gratis</span>
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex items-center justify-center rounded-xl p-2 text-slate-600 hover:bg-slate-100 min-[1440px]:hidden"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 py-3 min-[1440px]:hidden">
          <div className="grid gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cx(
                  "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold",
                  pathname === l.href || pathname.startsWith(l.href + "/")
                    ? "bg-brand-light text-brand-dark"
                    : "text-slate-700 hover:bg-slate-100"
                )}
              >
                <BookOpen className="h-4 w-4 text-brand" /> {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 grid gap-1 border-t border-slate-100 pt-3">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <LayoutDashboard className="h-4 w-4 text-brand" /> Dashboard
                </Link>
                {user.isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-bold text-amber-700 hover:bg-amber-50"
                  >
                    <ShieldCheck className="h-4 w-4" /> Admin
                  </Link>
                )}
                <Link
                  href="/profile"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <User className="h-4 w-4 text-brand" /> Profil ({user.name})
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    void logout();
                  }}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" /> Keluar
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <User className="h-4 w-4 text-brand" /> Masuk
                </Link>
                <Link
                  href="/auth/register"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand px-3 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
                >
                  Daftar Gratis
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}

/** Pemberitahuan mode demo — tampil bila Supabase belum dikonfigurasi. */
export function DemoBanner() {
  if (isSupabaseConfigured) return null;
  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs font-medium text-amber-800 sm:text-sm">
      Mode Demo — Supabase belum dikonfigurasi. Akun dan progres tersimpan di browser ini saja (localStorage).
      Isi <code className="rounded bg-amber-100 px-1 font-semibold">.env.local</code> dengan kredensial Supabase untuk mode penuh (lihat README).
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-navy-700 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="flex items-center gap-2 text-lg font-extrabold text-white">
            <GraduationCap className="h-6 w-6" /> English Mastery
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            Platform belajar Bahasa Inggris berbasis CEFR — dari A1 (Beginner) sampai C2 (Proficiency).
            Materi dwibahasa, audio, latihan interaktif, kuis, ujian, dan sertifikat.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">Belajar</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/jalur" className="hover:text-white">Jalur Sesuai Umur (Anak–Dewasa)</Link></li>
            <li><Link href="/levels" className="hover:text-white">Semua Level (A1–C2)</Link></li>
            <li><Link href="/kosakata" className="hover:text-white">Hafalan Kosakata Harian</Link></li>
            <li><Link href="/kalimat-harian" className="hover:text-white">Kalimat Harian Percakapan</Link></li>
            <li><Link href="/vocabulary" className="hover:text-white">Latihan Kosakata</Link></li>
            <li><Link href="/listening" className="hover:text-white">Latihan Listening</Link></li>
            <li><Link href="/speaking" className="hover:text-white">Latihan Speaking</Link></li>
            <li><Link href="/certificates" className="hover:text-white">Sertifikat</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">Tentang Sertifikat</p>
          <p className="mt-3 text-sm leading-relaxed">
            Sertifikat English Mastery adalah sertifikat penyelesaian kursus internal dan{" "}
            <strong className="text-white">bukan sertifikasi resmi CEFR</strong>. Sertifikat diterbitkan
            setelah seluruh bab dan ujian akhir suatu level lulus (nilai minimal 80%).
          </p>
        </div>
      </div>
      <div className="border-t border-navy-600 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} English Mastery — Learn English A1 to C2. Dibangun dengan Next.js + Supabase.
      </div>
    </footer>
  );
}
