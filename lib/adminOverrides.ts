"use client";

import { useEffect, useState } from "react";
import { CHAPTER_INDEX, getChaptersOfLevel } from "../data/curriculum";
import type { ChapterMeta, QuizQuestion, VocabItem } from "./types";

// ─── Override status "Segera hadir" per bab (oleh admin) ────────────────────

export interface ChapterOverride {
  comingSoon?: boolean;
}

const OVERRIDES_KEY = "em-admin-chapter-overrides";

export function loadChapterOverrides(): Record<string, ChapterOverride> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(OVERRIDES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, ChapterOverride>) : {};
  } catch {
    return {};
  }
}

export function saveChapterOverride(id: string, patch: ChapterOverride): void {
  try {
    const all = loadChapterOverrides();
    all[id] = { ...all[id], ...patch };
    window.localStorage.setItem(OVERRIDES_KEY, JSON.stringify(all));
  } catch {
    /* abaikan */
  }
}

function applyOverrides(metas: ChapterMeta[]): ChapterMeta[] {
  const ov = loadChapterOverrides();
  return metas.map((m) =>
    ov[m.id]?.comingSoon !== undefined ? { ...m, comingSoon: Boolean(ov[m.id].comingSoon) } : m
  );
}

/**
 * Daftar bab suatu level dengan override admin diterapkan.
 * Render pertama memakai data statis (aman untuk SSR/hydration),
 * override diterapkan setelah mount.
 */
export function useEffectiveChapters(level: string): ChapterMeta[] {
  const [chapters, setChapters] = useState<ChapterMeta[]>(() => getChaptersOfLevel(level));
  useEffect(() => {
    setChapters(applyOverrides(getChaptersOfLevel(level)));
  }, [level]);
  return chapters;
}

/** Seluruh indeks bab (120) dengan override admin diterapkan. */
export function useAllEffectiveChapters(): ChapterMeta[] {
  const [chapters, setChapters] = useState<ChapterMeta[]>(() => CHAPTER_INDEX);
  useEffect(() => {
    setChapters(applyOverrides(CHAPTER_INDEX));
  }, []);
  return chapters;
}

// ─── Kosakata kustom (ditambahkan admin) ────────────────────────────────────

export interface CustomVocab {
  chapterId: string;
  item: VocabItem;
}

const CUSTOM_VOCAB_KEY = "em-custom-vocab";

export function loadCustomVocab(): CustomVocab[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_VOCAB_KEY);
    return raw ? (JSON.parse(raw) as CustomVocab[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomVocab(entry: CustomVocab): void {
  try {
    const all = loadCustomVocab();
    all.push(entry);
    window.localStorage.setItem(CUSTOM_VOCAB_KEY, JSON.stringify(all));
  } catch {
    /* abaikan */
  }
}

export function removeCustomVocab(chapterId: string, word: string): void {
  try {
    const all = loadCustomVocab().filter((v) => !(v.chapterId === chapterId && v.item.word === word));
    window.localStorage.setItem(CUSTOM_VOCAB_KEY, JSON.stringify(all));
  } catch {
    /* abaikan */
  }
}

// ─── Soal kuis kustom (ditambahkan admin) ───────────────────────────────────

export interface CustomQuiz {
  chapterId: string;
  question: QuizQuestion;
}

const CUSTOM_QUIZ_KEY = "em-custom-quiz";

export function loadCustomQuiz(): CustomQuiz[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_QUIZ_KEY);
    return raw ? (JSON.parse(raw) as CustomQuiz[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomQuiz(entry: CustomQuiz): void {
  try {
    const all = loadCustomQuiz();
    all.push(entry);
    window.localStorage.setItem(CUSTOM_QUIZ_KEY, JSON.stringify(all));
  } catch {
    /* abaikan */
  }
}

export function removeCustomQuiz(chapterId: string, question: string): void {
  try {
    const all = loadCustomQuiz().filter((q) => !(q.chapterId === chapterId && q.question.question === question));
    window.localStorage.setItem(CUSTOM_QUIZ_KEY, JSON.stringify(all));
  } catch {
    /* abaikan */
  }
}
