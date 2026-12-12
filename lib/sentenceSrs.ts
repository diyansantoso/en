// ─── Repetisi berjarak kalimat harian — Leitner 5 kotak ────────────────────
// Konsisten dengan hafalan kosakata (lib/srs.ts): jeda 1 → 3 → 7 → 14 → 30
// hari. Penilaian 4 tingkat: Lagi (salah, kembali kotak 1), Sulit (tetap di
// kotak yang sama), Bagus (naik 1 kotak), Mudah (naik 2 kotak). Kalimat baru
// yang dinilai Bagus masuk kotak 1, Mudah masuk kotak 2.
// Progres tersimpan di localStorage perangkat ini saja.

import { BOX_INTERVALS, addDays, type DayRecord } from "./srs";

export const SENTENCE_SRS_KEY = "em-sentence-srs-v1";

export type Grade = "again" | "hard" | "good" | "easy";

export interface SentenceProgress {
  box: number;
  due: string;
  lastSeen: string;
  seen: number;
  correct: number;
  wrong: number;
}

export interface SentenceSrsState {
  version: 1;
  dailyTarget: number;
  sentences: Record<string, SentenceProgress>;
  favorites: string[];
  days: Record<string, DayRecord>;
}

export function emptySentenceState(): SentenceSrsState {
  return { version: 1, dailyTarget: 10, sentences: {}, favorites: [], days: {} };
}

export function loadSentenceSrs(): SentenceSrsState {
  if (typeof window === "undefined") return emptySentenceState();
  try {
    const raw = window.localStorage.getItem(SENTENCE_SRS_KEY);
    if (!raw) return emptySentenceState();
    const parsed = JSON.parse(raw) as Partial<SentenceSrsState>;
    return {
      version: 1,
      dailyTarget: [5, 10, 15, 20].includes(Number(parsed.dailyTarget))
        ? Number(parsed.dailyTarget)
        : 10,
      sentences:
        parsed.sentences && typeof parsed.sentences === "object" ? parsed.sentences : {},
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites.filter((x) => typeof x === "string") : [],
      days: parsed.days && typeof parsed.days === "object" ? parsed.days : {},
    };
  } catch {
    return emptySentenceState();
  }
}

export function saveSentenceSrs(state: SentenceSrsState): void {
  try {
    window.localStorage.setItem(SENTENCE_SRS_KEY, JSON.stringify(state));
  } catch {
    /* abaikan */
  }
}

export function resetSentenceSrs(): SentenceSrsState {
  try {
    window.localStorage.removeItem(SENTENCE_SRS_KEY);
  } catch {
    /* abaikan */
  }
  return emptySentenceState();
}

/** Terapkan penilaian pertama sebuah kalimat pada hari ini. */
export function applyGrade(
  state: SentenceSrsState,
  sentenceId: string,
  grade: Grade,
  today: string
): SentenceSrsState {
  const prev = state.sentences[sentenceId];
  let box: number;
  if (grade === "again") box = 1;
  else if (grade === "hard") box = prev ? prev.box : 1;
  else if (grade === "good") box = Math.min(5, prev ? prev.box + 1 : 1);
  else box = Math.min(5, prev ? prev.box + 2 : 2);
  const correct = grade !== "again";
  const next: SentenceProgress = {
    box,
    due: addDays(today, BOX_INTERVALS[box - 1]),
    lastSeen: today,
    seen: (prev?.seen ?? 0) + 1,
    correct: (prev?.correct ?? 0) + (correct ? 1 : 0),
    wrong: (prev?.wrong ?? 0) + (correct ? 0 : 1),
  };
  return { ...state, sentences: { ...state.sentences, [sentenceId]: next } };
}

export function dueSentenceIds(state: SentenceSrsState, today: string): string[] {
  return Object.entries(state.sentences)
    .filter(([, p]) => p.due <= today)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : 0))
    .map(([id]) => id);
}

export function nextNewSentenceIds(
  state: SentenceSrsState,
  bankIds: string[],
  count: number
): string[] {
  const out: string[] = [];
  for (const id of bankIds) {
    if (out.length >= count) break;
    if (!state.sentences[id]) out.push(id);
  }
  return out;
}

/** Dikuasai = kotak 4–5; sedang belajar = kotak 1–3. */
export function sentenceStats(state: SentenceSrsState) {
  const all = Object.values(state.sentences);
  return {
    mastered: all.filter((p) => p.box >= 4).length,
    learning: all.filter((p) => p.box < 4).length,
    learned: all.length,
  };
}

export function nextSentenceDueDate(state: SentenceSrsState, today: string): string | null {
  const future = Object.values(state.sentences)
    .map((p) => p.due)
    .filter((d) => d > today)
    .sort();
  return future[0] ?? null;
}

export function sentenceStreak(state: SentenceSrsState, today: string): number {
  let cursor = state.days[today]?.done ? today : addDays(today, -1);
  let streak = 0;
  while (state.days[cursor]?.done) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function toggleFavorite(state: SentenceSrsState, sentenceId: string): SentenceSrsState {
  const favorites = state.favorites.includes(sentenceId)
    ? state.favorites.filter((id) => id !== sentenceId)
    : [...state.favorites, sentenceId];
  return { ...state, favorites };
}
