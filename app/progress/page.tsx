"use client";

import { useMemo } from "react";
import Link from "next/link";
import { LEVELS } from "../../data/curriculum";
import { useProgress } from "../../lib/progress";
import { useAllEffectiveChapters } from "../../lib/adminOverrides";
import { levelProgressPercent } from "../../lib/locking";
import { Card, CardBody, CardHeader, Badge, ProgressBar, SectionTitle, Stat } from "../../components/ui";
import { formatDateTimeId, todayKey } from "../../lib/utils";

export default function ProgressPage() {
  const { state } = useProgress();
  const allChapters = useAllEffectiveChapters();

  const stats = useMemo(() => {
    const completed = Object.keys(state.completedChapters).length;
    const quizAttempts = state.attempts.filter((a) => a.kind === "quiz");
    const examAttempts = state.attempts.filter((a) => a.kind === "exam");
    const avg = state.attempts.length > 0 ? Math.round(state.attempts.reduce((n, a) => n + a.score, 0) / state.attempts.length) : 0;
    const totalMinutes = state.studyLog.reduce((n, e) => n + e.minutes, 0);
    // Streak: hari berurutan (termasuk hari ini bila ada log hari ini).
    const dates = new Set(state.studyLog.filter((e) => e.minutes > 0).map((e) => e.date));
    let streak = 0;
    const d = new Date();
    if (!dates.has(todayKey())) d.setDate(d.getDate() - 1);
    while (true) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (!dates.has(key)) break;
      streak++;
      d.setDate(d.getDate() - 1);
    }
    return { completed, quizAttempts: quizAttempts.length, examAttempts: examAttempts.length, avg, totalMinutes, streak };
  }, [state]);

  // Grafik 14 hari terakhir.
  const chart = useMemo(() => {
    const days: { date: string; label: string; minutes: number }[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      days.push({
        date: key,
        label: d.toLocaleDateString("id-ID", { day: "numeric", month: "short" }),
        minutes: state.studyLog.find((e) => e.date === key)?.minutes || 0,
      });
    }
    const max = Math.max(30, ...days.map((d) => d.minutes));
    return { days, max };
  }, [state]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <SectionTitle title="Learning Progress — Progres Belajarmu" subtitle="Pantau penyelesaian bab, nilai kuis, waktu belajar, dan streak harianmu." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Bab selesai" value={String(stats.completed)} sub="dari semua level" />
        <Stat label="Rata-rata nilai" value={state.attempts.length > 0 ? `${stats.avg}%` : "—"} sub={`${stats.quizAttempts} kuis · ${stats.examAttempts} ujian`} />
        <Stat label="Streak belajar" value={`${stats.streak} hari`} sub="hari berturut-turut" />
        <Stat label="Total waktu belajar" value={`${Math.floor(stats.totalMinutes / 60)}j ${stats.totalMinutes % 60}mnt`} sub={`${state.certificates.length} sertifikat diraih`} />
      </div>

      <Card className="mt-6">
        <CardHeader title="Waktu Belajar — 14 Hari Terakhir" subtitle="Menit belajar per hari" />
        <CardBody>
          <div className="flex h-36 items-end gap-1.5">
            {chart.days.map((d) => (
              <div key={d.date} className="group relative flex flex-1 flex-col items-center justify-end">
                <span className="mb-1 hidden text-[10px] font-bold text-navy-700 group-hover:block">{d.minutes}mnt</span>
                <div
                  className="w-full rounded-t-md bg-brand transition-all"
                  style={{ height: `${Math.max(3, (d.minutes / chart.max) * 100)}%` }}
                  title={`${d.label}: ${d.minutes} menit`}
                />
                <span className="mt-1 text-[9px] text-slate-400">{d.label.split(" ")[0]}</span>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <Card className="mt-6">
        <CardHeader title="Progres per Level" />
        <CardBody className="space-y-4">
          {LEVELS.map((level) => {
            const chapters = allChapters.filter((c) => c.level === level.code);
            const pct = levelProgressPercent(level.code, state, chapters);
            const done = chapters.filter((c) => state.completedChapters[c.id]).length;
            const published = chapters.filter((c) => !c.comingSoon).length;
            const cert = state.certificates.find((c) => c.level === level.code);
            return (
              <div key={level.code}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <Link href={`/levels/${level.code}`} className="font-bold text-navy-700 hover:underline">
                    {level.code} — {level.name} ({level.nameId})
                  </Link>
                  <span className="flex items-center gap-2">
                    {cert && <Badge color="#059669">Sertifikat diraih</Badge>}
                    <span className="text-slate-500">{done}/{published} bab · {pct}%</span>
                  </span>
                </div>
                <ProgressBar value={pct} className="mt-1.5" />
              </div>
            );
          })}
        </CardBody>
      </Card>

      <Card className="mt-6">
        <CardHeader title="Riwayat Kuis & Ujian" subtitle="Semua percobaan, terbaru di atas" />
        <CardBody>
          {state.attempts.length === 0 ? (
            <p className="text-sm text-slate-500">Belum ada riwayat. Kerjakan kuis di bab pertamamu untuk memulai!</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {state.attempts.map((a) => (
                <div key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                  <span className="font-medium text-slate-700">
                    {a.kind === "exam" ? `Ujian Akhir Level ${a.level}` : `Kuis Bab ${a.chapterId?.toUpperCase()}`}
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">{formatDateTimeId(a.date)}</span>
                    <span className="text-xs text-slate-500">{a.correct}/{a.total} benar</span>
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
