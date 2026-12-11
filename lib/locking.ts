import { getChaptersOfLevel } from "../data/curriculum";
import type { AdminSettings } from "./settings";
import type { ChapterMeta, ProgressState } from "./types";

/**
 * Bab pertama suatu level selalu terbuka. Bab berikutnya terbuka bila bab
 * sebelumnya sudah selesai dengan nilai kuis minimal passing grade.
 * Bila penguncian dimatikan admin, semua bab yang terbit terbuka.
 * Bab "Segera hadir" tidak pernah bisa dibuka.
 *
 * Parameter `chapters` (opsional) memungkinkan pemakaian daftar bab efektif
 * (dengan override admin); bila tidak diisi, dipakai data kurikulum statis.
 */
export function isChapterUnlocked(
  level: string,
  number: number,
  progress: ProgressState,
  settings: AdminSettings,
  chapters?: ChapterMeta[]
): boolean {
  const metas = chapters || getChaptersOfLevel(level);
  const meta = metas.find((m) => m.number === number);
  if (!meta || meta.comingSoon) return false;
  if (!settings.lockingEnabled) return true;
  if (number === 1) return true;
  const prevMeta = metas.find((m) => m.number === number - 1);
  if (!prevMeta || prevMeta.comingSoon) return false;
  const prevId = prevMeta.id;
  const prev = progress.completedChapters[prevId];
  if (!prev) return false;
  return prev.bestScore >= settings.passingGrade;
}

/** Bab berikutnya yang direkomendasikan untuk dipelajari di suatu level. */
export function nextChapterForLevel(
  level: string,
  progress: ProgressState,
  settings: AdminSettings,
  chapters?: ChapterMeta[]
): { id: string; number: number; title: string; titleId: string } | null {
  const metas = (chapters || getChaptersOfLevel(level)).filter((m) => !m.comingSoon);
  for (const meta of metas) {
    if (!progress.completedChapters[meta.id]) {
      if (isChapterUnlocked(level, meta.number, progress, settings, chapters)) return meta;
      return null;
    }
  }
  return null; // semua bab level ini selesai
}

/** Persentase penyelesaian suatu level (bab terbit yang selesai). */
export function levelProgressPercent(level: string, progress: ProgressState, chapters?: ChapterMeta[]): number {
  const metas = (chapters || getChaptersOfLevel(level)).filter((m) => !m.comingSoon);
  if (metas.length === 0) return 0;
  const done = metas.filter((m) => progress.completedChapters[m.id]).length;
  return Math.round((done / metas.length) * 100);
}

/** Apakah ujian akhir level sudah bisa dibuka (semua bab level selesai)? */
export function isExamUnlocked(level: string, progress: ProgressState, chapters?: ChapterMeta[]): boolean {
  const metas = (chapters || getChaptersOfLevel(level)).filter((m) => !m.comingSoon);
  if (metas.length === 0) return false;
  return metas.every((m) => progress.completedChapters[m.id]);
}

/** Apakah sertifikat level sudah didapat? */
export function hasCertificate(level: string, progress: ProgressState): boolean {
  return progress.certificates.some((c) => c.level === level);
}
