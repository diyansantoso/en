"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LEVELS } from "../../data/curriculum";
import { ALL_CHAPTERS } from "../../data/chapters";
import { SimpleQuestion } from "../../components/SimpleQuestion";
import { SectionTitle } from "../../components/ui";
import { BookOpen, ChevronDown } from "lucide-react";
import { cx } from "../../lib/utils";

export default function ReadingPage() {
  const [level, setLevel] = useState<string>("ALL");
  const [openId, setOpenId] = useState<string | null>(null);

  const chapters = useMemo(
    () => ALL_CHAPTERS.filter((c) => level === "ALL" || c.level === level),
    [level]
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <SectionTitle
        title="Reading Practice — Latihan Membaca"
        subtitle="Baca teksnya dengan saksama, lalu jawab pertanyaan pemahamannya. Setiap teks berasal dari bab yang sudah terbit."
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

      <div className="space-y-4">
        {chapters.map((ch) => (
          <div key={ch.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
            <button
              type="button"
              onClick={() => setOpenId(openId === ch.id ? null : ch.id)}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
            >
              <span className="flex min-w-0 items-center gap-3">
                <BookOpen className="h-5 w-5 shrink-0 text-brand" />
                <span className="min-w-0">
                  <span className="block truncate font-bold text-navy-700">
                    Level {ch.level} · Bab {ch.number}: {ch.title}
                  </span>
                  <span className="block truncate text-sm text-slate-500">{ch.readingQuestions.length} pertanyaan pemahaman</span>
                </span>
              </span>
              <ChevronDown className={cx("h-5 w-5 shrink-0 text-slate-400 transition", openId === ch.id && "rotate-180")} />
            </button>
            {openId === ch.id && (
              <div className="space-y-3 border-t border-slate-100 px-5 py-4">
                <p className="rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">{ch.readingPassage}</p>
                {ch.readingQuestions.map((q, i) => (
                  <SimpleQuestion key={i} q={q} index={i} />
                ))}
                <Link href={`/learn/${ch.level}/${ch.id}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline">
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
