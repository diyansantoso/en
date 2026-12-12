"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Clock, Lock } from "lucide-react";
import { getLevel } from "../../../data/curriculum";
import { getPublishedChapters } from "../../../data/chapters";
import { hasKidsVersion } from "../../../data/kids";
import { useProgress } from "../../../lib/progress";
import { loadSettings } from "../../../lib/settings";
import { isChapterUnlocked, isExamUnlocked, levelProgressPercent } from "../../../lib/locking";
import { useEffectiveChapters } from "../../../lib/adminOverrides";
import { Badge, ProgressBar, SectionTitle, EmptyState } from "../../../components/ui";
import { useAuth } from "../../../lib/auth";

export default function CourseDetailsPage() {
  const params = useParams();
  const levelCode = String(params.level || "").toUpperCase();
  const level = getLevel(levelCode);
  const { state } = useProgress();
  const { user, updateProfile } = useAuth();
  const router = useRouter();
  const [settings] = useState(loadSettings);
  const chapters = useEffectiveChapters(levelCode);

  if (!level) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState
          title="Level tidak ditemukan"
          description="Level yang kamu cari tidak ada. Pilih level dari daftar kurikulum."
          action={
            <Link href="/levels" className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white">
              Kembali ke Level
            </Link>
          }
        />
      </div>
    );
  }

  const published = getPublishedChapters(level.code);
  const pct = levelProgressPercent(level.code, state, chapters);
  const done = chapters.filter((c) => state.completedChapters[c.id]).length;
  const examUnlocked = isExamUnlocked(level.code, state, chapters);
  const isActiveLevel = user?.level === level.code;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <button
        type="button"
        onClick={() => router.push("/levels")}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy-700"
      >
        <ArrowLeft className="h-4 w-4" /> Semua Level
      </button>

      <div className="rounded-2xl p-6 text-white shadow-card sm:p-8" style={{ backgroundColor: level.color }}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <Badge color="#ffffff" className="!bg-white/20 !text-white">
              CEFR {level.code}
            </Badge>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              {level.code} — {level.name} <span className="font-medium opacity-80">({level.nameId})</span>
            </h1>
            <p className="mt-2 leading-relaxed text-white/85">{level.description}</p>
            <p className="mt-1 text-sm text-white/70">{level.descriptionId}</p>
          </div>
          <div className="rounded-2xl bg-white/15 px-5 py-4 text-center backdrop-blur">
            <p className="text-3xl font-extrabold">{pct}%</p>
            <p className="text-xs opacity-80">{done}/{published.length} bab selesai</p>
          </div>
        </div>
        <div className="mt-5">
          <ProgressBar value={pct} className="bg-white/25" barClassName="bg-white" />
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          {user && !isActiveLevel && (
            <button
              type="button"
              onClick={() => void updateProfile({ level: level.code })}
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-navy-700 transition hover:bg-slate-100"
            >
              Jadikan Level Aktif Saya
            </button>
          )}
          {examUnlocked ? (
            <Link
              href={`/exam/${level.code}`}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-navy-900 transition hover:bg-amber-300"
            >
              <Award className="h-4 w-4" /> Ikuti Ujian Akhir Level {level.code}
            </Link>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white/80">
              <Lock className="h-4 w-4" /> Ujian akhir terbuka setelah semua bab selesai
            </span>
          )}
        </div>
      </div>

      <div className="mt-8">
        <SectionTitle title={`Daftar Bab — ${chapters.length} Bab`} subtitle="Bab berikutnya terbuka setelah bab dan kuis sebelumnya lulus (nilai minimal 80%)." />
        <div className="space-y-3">
          {chapters.map((meta) => {
            const isDone = Boolean(state.completedChapters[meta.id]);
            const unlocked = isChapterUnlocked(level.code, meta.number, state, settings, chapters);
            const best = state.completedChapters[meta.id]?.bestScore;
            const inner = (
              <>
                <span className="flex min-w-0 items-center gap-3">
                  {isDone ? (
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-500" />
                  ) : meta.comingSoon ? (
                    <Lock className="h-6 w-6 shrink-0 text-slate-300" />
                  ) : unlocked ? (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                      {meta.number}
                    </span>
                  ) : (
                    <Lock className="h-6 w-6 shrink-0 text-slate-300" />
                  )}
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-navy-700">
                      Bab {meta.number}: {meta.title}
                    </span>
                    <span className="block truncate text-sm text-slate-500">
                      {meta.titleId}
                      {level.code === "A1" && !meta.comingSoon && (hasKidsVersion(meta.id)
                        ? <span className="font-bold text-emerald-600"> · Ada Versi Anak</span>
                        : <span className="font-bold text-amber-600"> · Versi anak segera hadir</span>)}
                    </span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-3 text-xs text-slate-400">
                  <span className="hidden items-center gap-1 sm:inline-flex">
                    <Clock className="h-3.5 w-3.5" /> ~{meta.estimatedMinutes} mnt
                  </span>
                  {meta.comingSoon ? (
                    <Badge color="#94a3b8">Segera hadir</Badge>
                  ) : isDone ? (
                    <Badge color="#059669">Selesai · {best}%</Badge>
                  ) : unlocked ? (
                    <span className="inline-flex items-center gap-1 font-bold text-brand">
                      Mulai <ArrowRight className="h-4 w-4" />
                    </span>
                  ) : (
                    <Badge color="#94a3b8">Terkunci</Badge>
                  )}
                </span>
              </>
            );
            const cls = "flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-card transition";
            if (meta.comingSoon || !unlocked) {
              return (
                <div key={meta.id} className={`${cls} opacity-75`}>
                  {inner}
                </div>
              );
            }
            return (
              <Link key={meta.id} href={`/learn/${level.code}/${meta.id}`} className={`${cls} hover:border-brand hover:shadow-soft`}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
