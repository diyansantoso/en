// ─── Mesin pengulangan berjarak (spaced repetition) — Leitner 5 kotak ──────
// Kata baru yang dijawab benar masuk kotak 1 (diulang besok). Setiap jawaban
// benar saat ulangan menaikkan kotak dengan jeda 1 → 3 → 7 → 14 → 30 hari.
// Jawaban salah menurunkan kata ke kotak 1 (diulang besok, dan diulang lagi
// dalam sesi yang sama oleh UI). Progres tersimpan di localStorage perangkat
// ini saja — tidak menyentuh Supabase/auth/progres bab.

export const SRS_KEY = "em-vocab-srs-v1";

/** Jeda ulangan (hari) untuk kotak 1..5. */
export const BOX_INTERVALS = [1, 3, 7, 14, 30];

export interface WordProgress {
  /** Kotak Leitner 1..5. */
  box: number;
  /** Tanggal jatuh tempo ulangan berikutnya, format YYYY-MM-DD (lokal). */
  due: string;
  /** Terakhir dijawab, YYYY-MM-DD. */
  lastSeen: string;
  seen: number;
  correct: number;
  wrong: number;
}

export interface DayRecord {
  newWords: number;
  reviews: number;
  correct: number;
  wrong: number;
  done: boolean;
}

export interface SrsState {
  version: 1;
  /** Target kata baru per hari pilihan pengguna; null = ikuti jalur umur. */
  dailyTarget: number | null;
  words: Record<string, WordProgress>;
  days: Record<string, DayRecord>;
}

export function emptyState(): SrsState {
  return { version: 1, dailyTarget: null, words: {}, days: {} };
}

export function loadSrs(): SrsState {
  if (typeof window === "undefined") return emptyState();
  try {
    const raw = window.localStorage.getItem(SRS_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<SrsState>;
    return {
      version: 1,
      dailyTarget: typeof parsed.dailyTarget === "number" ? parsed.dailyTarget : null,
      words: parsed.words && typeof parsed.words === "object" ? parsed.words : {},
      days: parsed.days && typeof parsed.days === "object" ? parsed.days : {},
    };
  } catch {
    return emptyState();
  }
}

export function saveSrs(state: SrsState): void {
  try {
    window.localStorage.setItem(SRS_KEY, JSON.stringify(state));
  } catch {
    /* abaikan */
  }
}

export function resetSrs(): SrsState {
  try {
    window.localStorage.removeItem(SRS_KEY);
  } catch {
    /* abaikan */
  }
  return emptyState();
}

// ─── Tanggal lokal ───────────────────────────────────────────────────────────

/** Kunci tanggal lokal YYYY-MM-DD untuk sebuah Date. */
export function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function todayKey(now: Date = new Date()): string {
  return dateKey(now);
}

/** Tambah n hari ke kunci tanggal (aman lintas bulan/tahun & DST). */
export function addDays(key: string, n: number): string {
  const [y, m, d] = key.split("-").map(Number);
  return dateKey(new Date(y, m - 1, d + n));
}

/** Format kunci tanggal jadi teks Indonesia, mis. "Minggu, 13 Desember 2026". */
export function formatDateKey(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ─── Logika jadwal ───────────────────────────────────────────────────────────

/**
 * Terapkan hasil jawaban pertama sebuah kata pada hari ini.
 * Benar: naik satu kotak (kata baru masuk kotak 1), jatuh tempo sesuai jeda
 * kotak barunya. Salah: turun ke kotak 1, jatuh tempo besok.
 */
export function applyAnswer(
  state: SrsState,
  wordId: string,
  correct: boolean,
  today: string
): SrsState {
  const prev = state.words[wordId];
  const box = correct ? Math.min(5, prev ? prev.box + 1 : 1) : 1;
  const next: WordProgress = {
    box,
    due: addDays(today, BOX_INTERVALS[box - 1]),
    lastSeen: today,
    seen: (prev?.seen ?? 0) + 1,
    correct: (prev?.correct ?? 0) + (correct ? 1 : 0),
    wrong: (prev?.wrong ?? 0) + (correct ? 0 : 1),
  };
  return { ...state, words: { ...state.words, [wordId]: next } };
}

/** ID kata yang jatuh tempo hari ini (atau terlewat), urut paling lama dulu. */
export function dueWordIds(state: SrsState, today: string): string[] {
  return Object.entries(state.words)
    .filter(([, p]) => p.due <= today)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : 0))
    .map(([id]) => id);
}

/** ID kata berikutnya yang belum pernah dipelajari, mengikuti urutan bank. */
export function nextNewWordIds(state: SrsState, bankIds: string[], count: number): string[] {
  const out: string[] = [];
  for (const id of bankIds) {
    if (out.length >= count) break;
    if (!state.words[id]) out.push(id);
  }
  return out;
}

/** Jumlah kata yang sudah dikuasai (kotak 4–5). */
export function masteredCount(state: SrsState): number {
  return Object.values(state.words).filter((p) => p.box >= 4).length;
}

/** Kata yang masih sulit: pernah salah minimal 2 kali, terbanyak dulu. */
export function hardWordIds(state: SrsState, limit = 10): string[] {
  return Object.entries(state.words)
    .filter(([, p]) => p.wrong >= 2)
    .sort((a, b) => b[1].wrong - a[1].wrong || a[1].box - b[1].box)
    .slice(0, limit)
    .map(([id]) => id);
}

/** Tanggal ulangan terdekat berikutnya (setelah hari ini), atau null. */
export function nextDueDate(state: SrsState, today: string): string | null {
  const future = Object.values(state.words)
    .map((p) => p.due)
    .filter((d) => d > today)
    .sort();
  return future[0] ?? null;
}

/**
 * Runtutan hari beruntun menyelesaikan sesi, dihitung mundur dari hari ini
 * (atau kemarin bila hari ini belum selesai — streak belum putus).
 */
export function streakDays(state: SrsState, today: string): number {
  let cursor = state.days[today]?.done ? today : addDays(today, -1);
  let streak = 0;
  while (state.days[cursor]?.done) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function recordDay(state: SrsState, today: string, record: DayRecord): SrsState {
  return { ...state, days: { ...state.days, [today]: record } };
}

/** Target kata baru bawaan menurut jalur umur. */
export function defaultTargetForPath(pathId: string | null): number {
  switch (pathId) {
    case "anak-7-9":
      return 3;
    case "anak-10-12":
      return 5;
    case "remaja":
      return 5;
    case "dewasa":
      return 10;
    default:
      return 5;
  }
}
