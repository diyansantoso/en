import { getChaptersOfLevel } from "../data/curriculum";
import { CHAPTER_MAP } from "../data/chapters";
import type { ChapterMeta, QuizQuestion } from "./types";

/**
 * Soal ujian akhir level: 1 soal per bab yang sudah terbit.
 * Untuk A1 = 20 soal (satu dari tiap bab). Level lain belum siap ujian
 * sampai seluruh babnya terbit — halaman ujian menampilkan "Segera hadir".
 */
export function buildExamQuestions(level: string, chapters?: ChapterMeta[]): QuizQuestion[] {
  const published = (chapters || getChaptersOfLevel(level)).filter((m) => !m.comingSoon);
  const questions: QuizQuestion[] = [];
  for (const meta of published) {
    const ch = CHAPTER_MAP[meta.id];
    if (!ch || ch.quiz.length === 0) continue;
    const q = ch.quiz[(meta.number - 1) % ch.quiz.length];
    questions.push({
      ...q,
      question: `[Bab ${meta.number} — ${meta.title}] ${q.question}`,
    });
  }
  return questions;
}

/** Durasi ujian (menit): 1,5 menit per soal, minimal 15 menit. */
export function examMinutes(level: string, chapters?: ChapterMeta[]): number {
  return Math.max(15, Math.round(buildExamQuestions(level, chapters).length * 1.5));
}
