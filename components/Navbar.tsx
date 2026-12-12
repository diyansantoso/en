"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  GraduationCap, Menu, X, LogOut, LayoutDashboard, ShieldCheck, User,
  ChevronDown, Home, BookOpen, Route, SpellCheck, BookMarked, PenLine,
  Layers, MessagesSquare, WholeWord, Headphones, Mic, TrendingUp, Award,
} from "lucide-react";
import { useAuth } from "../lib/auth";
import { isSupabaseConfigured } from "../lib/supabase";
import { dueWordIds, loadSrs, todayKey } from "../lib/srs";
import { dueSentenceIds, loadSentenceSrs } from "../lib/sentenceSrs";
import { cx } from "../lib/utils";

type NavItem = { href: string; label: string; desc: string; icon: typeof BookOpen };
type NavGroup = { label: string; items: NavItem[] };

/** Menu dikelompokkan supaya navbar lega: Beranda | Belajar | Latihan | Progres | akun. */
const NAV_GROUPS: NavGroup[] = [
  {
    label: "Belajar",
    items: [
      { href: "/levels", label: "Level A1–C2", desc: "Bab per level CEFR", icon: BookOpen },
      { href: "/jalur", label: "Jalur Umur", desc: "Anak, remaja, dewasa", icon: Route },
      { href: "/grammar", label: "Grammar", desc: "Tata bahasa per level", icon: SpellCheck },
      { href: "/reading", label: "Reading", desc: "Latihan membaca", icon: BookMarked },
      { href: "/writing", label: "Writing", desc: "Latihan menulis", icon: PenLine },
    ],
  },
  {
    label: "Latihan",
    items: [
      { href: "/kosakata", label: "Hafalan Kosakata", desc: "Repetisi berjarak harian", icon: Layers },
      { href: "/kalimat-harian", label: "Kalimat Harian", desc: "Percakapan sehari-hari", icon: MessagesSquare },
      { href: "/vocabulary", label: "Kosakata", desc: "Latihan kata per tema", icon: WholeWord },
      { href: "/listening", label: "Listening", desc: "Latihan mendengar", icon: Headphones },
      { href: "/speaking", label: "Speaking", desc: "Latihan berbicara", icon: Mic },
    ],
  },
  {
    label: "Progres",
    items: [
      { href: "/progress", label: "Progres Belajar", desc: "Streak dan pencapaian", icon: TrendingUp },
      { href: "/certificates", label: "Sertifikat", desc: "Sertifikat penyelesaian level", icon: Award },
    ],
  },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

/** Jalan pintas menu bawah mobile (ikon saja), sesuai mockup yang disetujui. */
const BOTTOM_NAV = [
  { href: "/", label: "Home", icon: Home, badge: null },
  { href: "/jalur", label: "Jalur Umur", icon: Route, badge: null },
  { href: "/kosakata", label: "Hafalan Kosakata", icon: Layers, badge: "vocab" },
  { href: "/kalimat-harian", label: "Kalimat Harian", icon: MessagesSquare, badge: "sentence" },
] as const;

/**
 * Menu bawah khusus mobile (<1024px): bar melayang kaca, ikon saja.
 * Badge hanya dari data nyata localStorage SRS (ulangan jatuh tempo hari ini).
 * Hamburger + drawer di header tetap untuk menu lengkap.
 */
export function MobileBottomNav() {
  const pathname = usePathname();
  const [badges, setBadges] = useState<{ vocab: number; sentence: number }>({ vocab: 0, sentence: 0 });

  useEffect(() => {
    const read = () => {
      try {
        const today = todayKey();
        setBadges({
          vocab: dueWordIds(loadSrs(), today).length,
          sentence: dueSentenceIds(loadSentenceSrs(), today).length,
        });
      } catch {
        setBadges({ vocab: 0, sentence: 0 });
      }
    };
    read();
    window.addEventListener("focus", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener("focus", read);
      window.removeEventListener("storage", read);
    };
  }, [pathname]);

  return (
    <nav
      aria-label="Menu bawah mobile"
      data-mobile-bottom-nav="true"
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 lg:hidden"
    >
      <div className="mx-auto flex max-w-md items-stretch justify-around gap-1 rounded-[1.75rem] border border-white/60 bg-white/85 p-1.5 shadow-[0_12px_36px_rgba(20,43,74,0.22)] backdrop-blur-xl">
        {BOTTOM_NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(pathname, item.href);
          const count = item.badge ? badges[item.badge] : 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={count > 0 ? `${item.label}, ${count} ulangan jatuh tempo` : item.label}
              title={item.label}
              aria-current={active ? "page" : undefined}
              className={cx(
                "relative flex min-h-[52px] flex-1 items-center justify-center rounded-3xl transition active:scale-95",
                active ? "bg-brand text-white shadow-lg shadow-brand/30" : "text-slate-500 hover:bg-slate-100 hover:text-navy-700"
              )}
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
              {count > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-[calc(50%-1.35rem)] top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-extrabold leading-none text-white ring-2 ring-white"
                >
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function DesktopDropdown({ group, pathname }: { group: NavGroup; pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const groupActive = group.items.some((i) => isActive(pathname, i.href));

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open ]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            setOpen(true);
            requestAnimationFrame(() =>
              wrapRef.current?.querySelector<HTMLAnchorElement>("a")?.focus()
            );
          }
        }}
        className={cx(
          "inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition",
          groupActive
            ? "bg-brand-light text-brand-dark"
            : "text-slate-600 hover:bg-slate-100 hover:text-navy-700"
        )}
      >
        {group.label}
        <ChevronDown className={cx("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
          {group.items.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "flex items-start gap-3 rounded-xl px-3 py-2.5 transition",
                  active ? "bg-brand-light" : "hover:bg-slate-50"
                )}
              >
                <span className={cx(
                  "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  active ? "bg-brand text-white" : "bg-brand-light text-brand-dark"
                )}>
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className={cx("block text-sm font-bold", active ? "text-brand-dark" : "text-navy-700")}>
                    {item.label}
                  </span>
                  <span className="block text-xs text-slate-500">{item.desc}</span>
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-700 text-white">
            <GraduationCap className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold text-navy-700">English Mastery</span>
            <span className="hidden text-[11px] font-semibold tracking-wide text-slate-400 sm:block">LEARN ENGLISH A1 TO C2</span>
          </span>
        </Link>

        <nav aria-label="Menu utama" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={cx(
              "whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition",
              pathname === "/"
                ? "bg-brand-light text-brand-dark"
                : "text-slate-600 hover:bg-slate-100 hover:text-navy-700"
            )}
          >
            Beranda
          </Link>
          {NAV_GROUPS.map((g) => (
            <DesktopDropdown key={g.label} group={g} pathname={pathname} />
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Menu mobile" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-3 lg:hidden">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            aria-current={pathname === "/" ? "page" : undefined}
            className={cx(
              "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold",
              pathname === "/" ? "bg-brand-light text-brand-dark" : "text-slate-700 hover:bg-slate-100"
            )}
          >
            <Home className="h-4 w-4 text-brand" /> Beranda
          </Link>

          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mt-4">
              <p className="px-3 text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                {group.label}
              </p>
              <div className="mt-1.5 grid gap-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold",
                        active ? "bg-brand-light text-brand-dark" : "text-slate-700 hover:bg-slate-100"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-brand" />
                      <span>{item.label}</span>
                      <span className="ml-auto hidden text-xs font-medium text-slate-400 min-[420px]:block">
                        {item.desc}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="mt-5 border-t border-slate-100 pb-2 pt-4">
            <p className="px-3 text-[11px] font-extrabold uppercase tracking-widest text-slate-400">Akun</p>
            <div className="mt-2 grid gap-2">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center gap-3 rounded-xl bg-navy-700 px-3 py-2.5 text-sm font-bold text-white hover:bg-navy-600"
                  >
                    <LayoutDashboard className="h-4 w-4" /> Dashboard
                  </Link>
                  {user.isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-amber-700 hover:bg-amber-50"
                    >
                      <ShieldCheck className="h-4 w-4" /> Admin
                    </Link>
                  )}
                  <Link
                    href="/profile"
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <User className="h-4 w-4 text-brand" /> Profil ({user.name})
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      void logout();
                    }}
                    className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" /> Keluar
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-navy-700 px-3 py-3 text-sm font-bold text-navy-700 hover:bg-slate-50"
                  >
                    <User className="h-4 w-4" /> Masuk
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-3 py-3 text-sm font-bold text-white hover:bg-brand-dark"
                  >
                    Daftar Gratis
                  </Link>
                </>
              )}
            </div>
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
    <div data-demo-banner="true" className="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs font-medium text-amber-800 sm:text-sm">
      Mode Demo — Supabase belum dikonfigurasi. Akun dan progres tersimpan di browser ini saja (localStorage).
      Isi <code className="rounded bg-amber-100 px-1 font-semibold">.env.local</code> dengan kredensial Supabase untuk mode penuh (lihat README).
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-navy-700 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 text-lg font-extrabold text-white">
            <GraduationCap className="h-6 w-6" /> English Mastery
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            Platform belajar Bahasa Inggris berbasis CEFR — dari A1 (Beginner) sampai C2 (Proficiency).
            Materi dwibahasa, audio, latihan interaktif, kuis, ujian, dan sertifikat.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Sertifikat English Mastery adalah sertifikat penyelesaian kursus internal dan{" "}
            <strong className="text-slate-200">bukan sertifikasi resmi CEFR</strong>. Sertifikat diterbitkan
            setelah seluruh bab dan ujian akhir suatu level lulus (nilai minimal 80%).
          </p>
        </div>
        {NAV_GROUPS.map((group) => (
          <nav key={group.label} aria-label={`Footer ${group.label}`}>
            <p className="text-sm font-bold uppercase tracking-wide text-white">{group.label}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-1 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-navy-600 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} English Mastery — Learn English A1 to C2. Dibangun dengan Next.js + Supabase.
      </div>
    </footer>
  );
}
