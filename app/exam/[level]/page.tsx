"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Award, Clock, Lock } from "lucide-react";
import { getLevel } from "../../../data/curriculum";
import { buildExamQuestions, examMinutes } from "../../../lib/exams";
import { useAuth } from "../../../lib/auth";
import { useProgress } from "../../../lib/progress";
import { loadSettings } from "../../../lib/settings";
import { isExamUnlocked } from "../../../lib/locking";
import { useEffectiveChapters } from "../../../lib/adminOverrides";
import { certificateNumber, uid } from "../../../lib/utils";
import { QuizRunner, type QuizResult } from "../../../components/QuizRunner";
import { EmptyState } from "../../../components/ui";
import type { QuizAttempt } from "../../../lib/types";

export default function ExamPage() {
  const params = useParams();
  const levelCode = String(params.level || "").toUpperCase();
  const level = getLevel(levelCode);
  const { user } = useAuth();
  const { state, recordAttempt, awardCertificate, logStudy } = useProgress();
  const [settings] = useState(loadSettings);
  const [passed, setPassed] = useState(false);
  const [certId, setCertId] = useState<string | null>(null);

  const chapters = useEffectiveChapters(levelCode);
  const published = chapters.filter((c) => !c.comingSoon);
  const examReady = published.length === chapters.length && chapters.length > 0;
  const unlocked = level ? isExamUnlocked(level.code, state, chapters) : false;
  const questions = level ? buildExamQuestions(level.code, chapters) : [];
  const minutes = level ? examMinutes(level.code, chapters) : 30;

  if (!level) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState title="Level tidak ditemukan" description="Periksa kembali tautannya." />
      </div>
    );
  }

  if (!examReady) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState
          title={`Ujian Akhir Level ${levelCode} — Segera Hadir`}
          description={`Ujian akhir baru dibuka setelah seluruh 20 bab Level ${levelCode} terbit. Saat ini baru ${published.length} dari ${chapters.length} bab yang terbit. Sambil menunggu, kamu bisa menyelesaikan bab-bab yang sudah ada.`}
          action={
            <Link href={`/levels/${levelCode}`} className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white">
              Lihat Bab Level {levelCode}
            </Link>
          }
        />
      </div>
    );
  }

  if (!unlocked) {
    const done = chapters.filter((c) => state.completedChapters[c.id]).length;
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState
          title="Ujian akhir masih terkunci"
          description={`Kamu sudah menyelesaikan ${done} dari ${chapters.length} bab Level ${levelCode}. Selesaikan semua bab dan lulus kuisnya (nilai minimal ${settings.passingGrade}%) untuk membuka ujian akhir.`}
          action={
            <Link href={`/levels/${levelCode}`} className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white">
              Lanjutkan Belajar
            </Link>
          }
        />
      </div>
    );
  }

  function handleFinish(result: QuizResult) {
    const attempt: QuizAttempt = {
      id: `ex-${Date.now()}-${uid(4)}`,
      level: levelCode,
      kind: "exam",
      score: result.score,
      total: result.total,
      correct: result.correct,
      passed: result.passed,
      date: new Date().toISOString(),
    };
    recordAttempt(attempt);
    logStudy(20);
    if (result.passed) {
      const id = certificateNumber(levelCode);
      awardCertificate({
        id,
        level: levelCode,
        userName: user?.name || "Siswa English Mastery",
        date: new Date().toISOString(),
        score: result.score,
      });
      setCertId(id);
      setPassed(true);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6 rounded-2xl bg-navy-700 p-6 text-white shadow-card">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold">
          <Award className="h-7 w-7 text-amber-400" /> Ujian Akhir Level {levelCode}
        </h1>
        <p className="mt-2 flex flex-wrap items-center gap-4 text-sm text-white/80">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {questions.length} soal · {minutes} menit</span>
          <span className="inline-flex items-center gap-1.5"><Lock className="h-4 w-4" /> Nilai minimal lulus {settings.passingGrade}%</span>
        </p>
        <p className="mt-2 text-sm text-white/70">
          Soal diambil dari seluruh bab Level {levelCode}. Jawaban tidak bisa diubah setelah dipilih.
          Bila lulus, sertifikat Level {levelCode} langsung diterbitkan.
        </p>
      </div>

      <QuizRunner
        questions={questions}
        title={`Ujian Akhir — Level ${levelCode} ${level.name}`}
        subtitle="Kerjakan dengan tenang. Waktu berjalan dan soal tidak bisa dilewati tanpa menjawab."
        timeLimitSeconds={minutes * 60}
        passingGrade={settings.passingGrade}
        onFinish={handleFinish}
        finishLabel="Selesai & Lihat Hasil"
      />

      {passed && certId && (
        <div className="mt-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-6 text-center">
          <p className="text-lg font-extrabold text-emerald-800">Selamat! Sertifikat Level {levelCode} sudah terbit 🎉</p>
          <p className="mt-1 text-sm text-emerald-700">Nomor sertifikat: <strong>{certId}</strong></p>
          <Link
            href="/certificates"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            <Award className="h-4 w-4" /> Lihat & Unduh Sertifikat
          </Link>
        </div>
      )}
    </div>
  );
}
