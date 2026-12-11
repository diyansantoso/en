"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LEVELS } from "../../data/curriculum";
import { ALL_CHAPTERS } from "../../data/chapters";
import { SectionTitle } from "../../components/ui";
import { ChevronDown, BookOpen } from "lucide-react";
import { cx } from "../../lib/utils";

export default function GrammarPage() {
  const [level, setLevel] = useState<string>("ALL");
  const [openKey, setOpenKey] = useState<string | null>(null);

  const chapters = useMemo(
    () => ALL_CHAPTERS.filter((c) => level === "ALL" || c.level === level),
    [level]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <SectionTitle
        title="Grammar Lessons — Pelajaran Tata Bahasa"
        subtitle="Semua materi grammar dari bab yang terbit: rumus, aturan, dan contoh benar vs salah. Klik untuk membuka penjelasannya."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setLevel("ALL")}
          className={cx("rounded-full px-4 py-2 text-sm font-bold", level === "ALL" ? "bg-navy-700 text-white" : "border border-slate-300 bg-white text-slate-600")}
        >
          Semua Level
        </button>
        {LEVELS.map((l) => (
          <button
            key={l.code}
            type="button"
            onClick={() => setLevel(l.code)}
            className={cx("rounded-full px-4 py-2 text-sm font-bold", level === l.code ? "text-white" : "border border-slate-300 bg-white text-slate-600")}
            style={level === l.code ? { backgroundColor: l.color } : undefined}
          >
            {l.code}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {chapters.map((ch) => (
          <div key={ch.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
            <button
              type="button"
              onClick={() => setOpenKey(openKey === ch.id ? null : ch.id)}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
            >
              <span className="flex min-w-0 items-center gap-3">
                <BookOpen className="h-5 w-5 shrink-0 text-brand" />
                <span className="min-w-0">
                  <span className="block truncate font-bold text-navy-700">
                    Level {ch.level} · Bab {ch.number}: {ch.title}
                  </span>
                  <span className="block truncate text-sm text-slate-500">{ch.grammarPoints.join(" · ")}</span>
                </span>
              </span>
              <ChevronDown className={cx("h-5 w-5 shrink-0 text-slate-400 transition", openKey === ch.id && "rotate-180")} />
            </button>
            {openKey === ch.id && (
              <div className="border-t border-slate-100 px-5 py-4">
                {ch.theory.map((t, i) => (
                  <div key={i} className="mb-4 last:mb-0">
                    <p className="font-bold text-navy-700">{t.heading}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{t.content}</p>
                    {t.formula && (
                      <p className="mt-2 rounded-lg bg-brand-light px-3 py-2 text-sm font-bold text-brand-dark">{t.formula}</p>
                    )}
                    {t.bullets && (
                      <ul className="mt-2 space-y-1">
                        {t.bullets.map((b, j) => (
                          <li key={j} className="text-sm text-slate-600">• {b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                <div className="mt-4">
                  <p className="text-sm font-bold text-navy-700">Kesalahan umum:</p>
                  {ch.commonMistakes.map((m, i) => (
                    <p key={i} className="mt-1 text-sm text-slate-600">
                      <span className="text-red-600">✗ {m.wrong}</span> → <span className="text-emerald-700">✓ {m.correct}</span>
                    </p>
                  ))}
                </div>
                <Link
                  href={`/learn/${ch.level}/${ch.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                >
                  Buka bab lengkap →
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
