"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getChapter } from "../../../../data/chapters";
import { getLevel } from "../../../../data/curriculum";
import { useAuth } from "../../../../lib/auth";
import { useProgress } from "../../../../lib/progress";
import { loadSettings } from "../../../../lib/settings";
import { isChapterUnlocked } from "../../../../lib/locking";
import { loadCustomQuiz, useEffectiveChapters } from "../../../../lib/adminOverrides";
import { uid } from "../../../../lib/utils";
import { QuizRunner, type QuizResult } from "../../../../components/QuizRunner";
import { EmptyState } from "../../../../components/ui";
import type { QuizAttempt, QuizQuestion } from "../../../../lib/types";

export default function QuizPage() {
  const params = useParams();
  const levelCode = String(params.level || "").toUpperCase();
  const chapterId = String(params.chapter || "").toLowerCase();
  const chapter = getChapter(chapterId);
  const level = getLevel(levelCode);
  const { user } = useAuth();
  const { state, recordAttempt, completeChapter, logStudy } = useProgress();
  const [settings] = useState(loadSettings);
  const [done, setDone] = useState(false);
  const effectiveChapters = useEffectiveChapters(levelCode);
  const [customQuestions, setCustomQuestions] = useState<QuizQuestion[]>([]);

  useEffect(() => {
    setCustomQuestions(loadCustomQuiz().filter((q) => q.chapterId === chapterId).map((q) => q.question));
  }, [chapterId]);

  if (!chapter || !level) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState
          title="Kuis tidak ditemukan"
          description="Bab yang kamu cari belum diterbitkan atau tautannya salah."
          action={
            <Link href="/levels" className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white">
              Kembali ke Level
            </Link>
          }
        />
      </div>
    );
  }

  const unlocked = isChapterUnlocked(levelCode, chapter.number, state, settings, effectiveChapters);
  if (!unlocked) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState
          title="Kuis ini masih terkunci"
          description="Selesaikan bab dan kuis sebelumnya dengan nilai minimal 80% untuk membuka kuis ini."
          action={
            <Link href={`/levels/${levelCode}`} className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white">
              Kembali ke Level {levelCode}
            </Link>
          }
        />
      </div>
    );
  }

  function handleFinish(result: QuizResult) {
    const attempt: QuizAttempt = {
      id: `qa-${Date.now()}-${uid(4)}`,
      chapterId: chapter!.id,
      level: levelCode,
      kind: "quiz",
      score: result.score,
      total: result.total,
      correct: result.correct,
      passed: result.passed,
      date: new Date().toISOString(),
    };
    recordAttempt(attempt);
    logStudy(10);
    if (result.passed) completeChapter(chapter!.id, result.score);
    setDone(true);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <QuizRunner
        questions={[...chapter.quiz, ...customQuestions]}
        title={`Kuis Bab ${chapter.number}: ${chapter.title}`}
        subtitle={`Level ${levelCode} — ${level.name} · Nilai minimal lulus ${settings.passingGrade}% · ${user ? user.name : "Mode tamu"}`}
        passingGrade={settings.passingGrade}
        onFinish={handleFinish}
      />
      {done && (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={`/learn/${levelCode}/${chapter.id}`}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
          >
            Kembali ke Materi
          </Link>
          <Link
            href={`/levels/${levelCode}`}
            className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600"
          >
            Lanjut ke Bab Berikutnya
          </Link>
        </div>
      )}
    </div>
  );
}
