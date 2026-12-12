"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Award, BookOpen, Flame, Target, TrendingUp, Lock, CheckCircle2 } from "lucide-react";
import { useAuth } from "../../lib/auth";
import { useAgePath } from "../../lib/agePath";
import { useProgress } from "../../lib/progress";
import { loadSettings } from "../../lib/settings";
import { getLevel } from "../../data/curriculum";
import { isChapterUnlocked, levelProgressPercent, nextChapterForLevel } from "../../lib/locking";
import { useAllEffectiveChapters } from "../../lib/adminOverrides";
import { Card, CardBody, CardHeader, Badge, ProgressBar, Stat } from "../../components/ui";
import { VocabDailyCard } from "../../components/VocabDailyCard";
import { formatDateTimeId, todayKey } from "../../lib/utils";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const { path: agePath } = useAgePath();
  const { state, loading: progressLoading } = useProgress();
  const router = useRouter();
  const [settings] = useState(loadSettings);
  const allChapters = useAllEffectiveChapters();
  const levelChapters = useMemo(
    () => allChapters.filter((c) => c.level === (user?.level || "A1")),
    [allChapters, user?.level]
  );

  useEffect(() => {
    if (!authLoading && !user) router.push("/auth/login");
  }, [authLoading, user, router]);

  const stats = useMemo(() => {
    const completed = Object.keys(state.completedChapters).length;
    const attempts = state.attempts.filter((a) => a.kind === "quiz");
    const avg = attempts.length > 0 ? Math.round(attempts.reduce((n, a) => n + a.score, 0) / attempts.length) : 0;
    const todayMinutes = state.studyLog.find((e) => e.date === todayKey())?.minutes || 0;
    const totalMinutes = state.studyLog.reduce((n, e) => n + e.minutes, 0);
    return { completed, attempts: attempts.length, avg, todayMinutes, totalMinutes };
  }, [state]);

  const activeLevel = getLevel(user?.level || "A1") || getLevel("A1")!;
  const nextChapter = nextChapterForLevel(activeLevel.code, state, settings, levelChapters);
  const levelPct = levelProgressPercent(activeLevel.code, state, levelChapters);

  if (authLoading || progressLoading) {
    return <div className="mx-auto max-w-7xl px-4 py-12 text-center text-slate-500">Memuat dashboard…</div>;
  }
  if (!user) return null;

  const recentAttempts = state.attempts.slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-700 sm:text-3xl">Halo, {user.name} 👋</h1>
          <p className="mt-1 text-slate-500">
            Level aktif: <strong className="text-navy-700">{activeLevel.code} — {activeLevel.name} ({activeLevel.nameId})</strong>
          </p>
        </div>
        <Link
          href="/levels"
          className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600"
        >
          <BookOpen className="h-4 w-4" /> Lanjut Belajar
        </Link>
      </div>

      {agePath ? (
        <Link
          href={`/jalur/${agePath.id}`}
          className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 p-4 transition hover:-translate-y-0.5 hover:shadow-soft"
          style={{ borderColor: agePath.color, backgroundColor: agePath.softBg }}
        >
          <span className="min-w-0">
            <span className="block text-xs font-extrabold uppercase tracking-wide" style={{ color: agePath.color }}>
              Jalur belajarmu
            </span>
            <span className="block truncate font-extrabold text-navy-700">
              {agePath.name} {agePath.ageLabel} · {agePath.schoolLabel} · Level {agePath.cefrLabel}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-extrabold" style={{ color: agePath.color }}>
            Buka jalur <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      ) : (
        <Link
          href="/jalur"
          className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-white p-4 transition hover:border-brand hover:shadow-soft"
        >
          <span className="min-w-0">
            <span className="block font-extrabold text-navy-700">Belum memilih jalur umur</span>
            <span className="block text-sm text-slate-500">
              Anak 7–9, Anak 10–12, Remaja 13–17, atau Dewasa 18+ — materinya menyesuaikan umurmu.
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand">
            Pilih jalur <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      )}

      <div className="mt-5">
        <VocabDailyCard kid={Boolean(agePath?.kid)} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Bab selesai" value={String(stats.completed)} sub="dari seluruh level" />
        <Stat label="Rata-rata nilai kuis" value={stats.attempts > 0 ? `${stats.avg}%` : "—"} sub={`${stats.attempts} kuis dikerjakan`} />
        <Stat label="Belajar hari ini" value={`${stats.todayMinutes} mnt`} sub={`Target harian: ${user.dailyTargetMinutes} mnt`} />
        <Stat label="Total waktu belajar" value={`${Math.floor(stats.totalMinutes / 60)}j ${stats.totalMinutes % 60}mnt`} sub={`${state.certificates.length} sertifikat diraih`} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {/* Progres level aktif + rekomendasi */}
        <Card className="lg:col-span-2">
          <CardHeader title={`Progres Level ${activeLevel.code} — ${activeLevel.name}`} subtitle={`${levelPct}% selesai`} />
          <CardBody>
            <ProgressBar value={levelPct} className="h-3" />
            <div className="mt-5 space-y-2">
              {levelChapters.slice(0, 6).map((meta) => {
                const done = Boolean(state.completedChapters[meta.id]);
                const unlocked = isChapterUnlocked(activeLevel.code, meta.number, state, settings, levelChapters);
                const best = state.completedChapters[meta.id]?.bestScore;
                return (
                  <div key={meta.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3 py-2.5">
                    <span className="flex min-w-0 items-center gap-2.5 text-sm">
                      {done ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                      ) : meta.comingSoon ? (
                        <Lock className="h-5 w-5 shrink-0 text-slate-300" />
                      ) : (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[11px] font-bold text-slate-500">
                          {meta.number}
                        </span>
                      )}
                      <span className="truncate font-medium text-slate-700">
                        Bab {meta.number}: {meta.title}
                      </span>
                    </span>
                    <span className="shrink-0 text-xs text-slate-400">
                      {meta.comingSoon ? "Segera hadir" : done ? `Nilai terbaik ${best}%` : unlocked ? "Terbuka" : "Terkunci"}
                    </span>
                  </div>
                );
              })}
            </div>
            {nextChapter ? (
              <Link
                href={`/learn/${activeLevel.code}/${nextChapter.id}`}
                className="mt-5 flex items-center justify-between rounded-xl bg-brand-light px-4 py-3.5 transition hover:bg-blue-100"
              >
                <span>
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-dark">
                    <TrendingUp className="h-4 w-4" /> Rekomendasi berikutnya
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-navy-700">
                    Bab {nextChapter.number}: {nextChapter.title}
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-brand-dark" />
              </Link>
            ) : (
              <Link
                href={`/exam/${activeLevel.code}`}
                className="mt-5 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3.5 transition hover:bg-emerald-100"
              >
                <span>
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-700">
                    <Award className="h-4 w-4" /> Semua bab selesai!
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-navy-700">Lanjut ke Ujian Akhir Level {activeLevel.code}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-emerald-700" />
              </Link>
            )}
          </CardBody>
        </Card>

        {/* Target harian + sertifikat */}
        <div className="space-y-5">
          <Card>
            <CardHeader title="Target Harian" subtitle="Konsistensi mengalahkan kecepatan" />
            <CardBody>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <Flame className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-lg font-extrabold text-navy-700">
                    {stats.todayMinutes} / {user.dailyTargetMinutes} menit
                  </p>
                  <p className="text-xs text-slate-500">
                    {stats.todayMinutes >= user.dailyTargetMinutes ? "Target hari ini tercapai. Hebat!" : "Sedikit lagi mencapai target hari ini."}
                  </p>
                </div>
              </div>
              <ProgressBar value={(stats.todayMinutes / user.dailyTargetMinutes) * 100} className="mt-4" />
              <Link href="/progress" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
                <Target className="h-4 w-4" /> Lihat progres lengkap
              </Link>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Sertifikat Saya" />
            <CardBody>
              {state.certificates.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Belum ada sertifikat. Selesaikan semua bab dan lulus ujian akhir suatu level untuk mendapatkan sertifikat.
                </p>
              ) : (
                <div className="space-y-2">
                  {state.certificates.map((c) => (
                    <Link key={c.id} href="/certificates" className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2.5 transition hover:bg-slate-50">
                      <span className="flex items-center gap-2 text-sm font-semibold text-navy-700">
                        <Award className="h-5 w-5 text-amber-500" /> Level {c.level}
                      </span>
                      <Badge color="#059669">Nilai {c.score}%</Badge>
                    </Link>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Riwayat */}
      <Card className="mt-6">
        <CardHeader title="Riwayat Belajar" subtitle="Kuis dan ujian terakhir" />
        <CardBody>
          {recentAttempts.length === 0 ? (
            <p className="text-sm text-slate-500">Belum ada riwayat. Kerjakan kuis di bab pertamamu untuk memulai!</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentAttempts.map((a) => (
                <div key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                  <span className="font-medium text-slate-700">
                    {a.kind === "exam" ? `Ujian Akhir Level ${a.level}` : `Kuis Bab ${a.chapterId?.toUpperCase()}`}
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">{formatDateTimeId(a.date)}</span>
                    <Badge color={a.passed ? "#059669" : "#d97706"}>{a.score}% · {a.passed ? "Lulus" : "Belum lulus"}</Badge>
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
