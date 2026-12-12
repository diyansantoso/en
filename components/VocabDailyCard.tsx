"use client";

// Kartu ajakan hafalan kosakata harian untuk dashboard & halaman jalur.
// Membaca ringkasan progres dari localStorage perangkat ini.

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Flame } from "lucide-react";
import { dueWordIds, loadSrs, masteredCount, streakDays, todayKey } from "../lib/srs";

export function VocabDailyCard({ kid = false }: { kid?: boolean }) {
  const [info, setInfo] = useState<{ due: number; streak: number; mastered: number; done: boolean } | null>(null);

  useEffect(() => {
    const state = loadSrs();
    const today = todayKey();
    setInfo({
      due: dueWordIds(state, today).length,
      streak: streakDays(state, today),
      mastered: masteredCount(state),
      done: Boolean(state.days[today]?.done),
    });
  }, []);

  return (
    <Link
      href="/kosakata"
      className={
        kid
          ? "flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-amber-300 bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50 p-5 transition hover:-translate-y-0.5 hover:shadow-soft"
          : "flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-brand-light bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-soft"
      }
    >
      <span className="min-w-0">
        <span className={`block font-extrabold text-navy-700 ${kid ? "text-lg sm:text-xl" : ""}`}>
          🧠 Hafalan Kosakata Harian
        </span>
        <span className={`mt-0.5 block text-slate-500 ${kid ? "text-base" : "text-sm"}`}>
          {info === null
            ? "Kata baru setiap hari + ulangan kata kemarin supaya tidak lupa."
            : info.done
              ? "Target hari ini sudah selesai. Hebat! 🎉 Boleh latihan bebas lagi."
              : info.due > 0
                ? `Ada ${info.due} kata ulangan menunggu hari ini, plus kata baru.`
                : "Kata baru setiap hari + ulangan kata kemarin supaya tidak lupa."}
        </span>
        {info !== null && (info.streak > 0 || info.mastered > 0) && (
          <span className="mt-1.5 flex flex-wrap gap-2 text-xs font-bold">
            {info.streak > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-1 text-orange-700">
                <Flame className="h-3.5 w-3.5" /> {info.streak} hari beruntun
              </span>
            )}
            {info.mastered > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" /> {info.mastered} kata dikuasai
              </span>
            )}
          </span>
        )}
      </span>
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand font-extrabold text-white ${
          kid ? "min-h-[48px] px-5 py-3 text-base" : "px-4 py-2.5 text-sm"
        }`}
      >
        {info?.done ? "Latihan lagi" : "Mulai hafalan"} <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
