"use client";

import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { LEVELS } from "../../data/curriculum";
import { useProgress } from "../../lib/progress";
import { levelProgressPercent } from "../../lib/locking";
import { useAllEffectiveChapters } from "../../lib/adminOverrides";
import { Badge, ProgressBar, SectionTitle } from "../../components/ui";

export default function LevelsPage() {
  const { state } = useProgress();
  const allChapters = useAllEffectiveChapters();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <SectionTitle
        title="Learning Levels — Pilih Levelmu"
        subtitle="Enam level berdasarkan standar CEFR, dari pemula (A1) sampai mahir (C2). Mulai dari level yang sesuai dengan kemampuanmu."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {LEVELS.map((level) => {
          const chapters = allChapters.filter((c) => c.level === level.code);
          const published = chapters.filter((c) => !c.comingSoon);
          const pct = levelProgressPercent(level.code, state, chapters);
          const done = chapters.filter((c) => state.completedChapters[c.id]).length;
          return (
            <Link
              key={level.code}
              href={`/levels/${level.code}`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-extrabold text-white"
                  style={{ backgroundColor: level.color }}
                >
                  {level.code}
                </span>
                <Badge color={level.color}>{level.cefr} · CEFR</Badge>
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy-700">
                {level.name} <span className="font-medium text-slate-400">· {level.nameId}</span>
              </h3>
              <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-slate-500">{level.descriptionId}</p>
              <div className="mt-4">
                <div className="flex justify-between text-xs font-semibold text-slate-500">
                  <span>{done}/{published.length} bab selesai</span>
                  <span>{pct}%</span>
                </div>
                <ProgressBar value={pct} className="mt-1.5" barClassName="bg-brand" />
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-sm font-bold text-brand group-hover:underline">
                {published.length < 20 ? (
                  <>
                    <Lock className="h-4 w-4" /> {published.length} bab terbit · {20 - published.length} segera hadir
                  </>
                ) : (
                  <>
                    Buka level <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
