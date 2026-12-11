"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getSupabase, isSupabaseConfigured } from "./supabase";
import { useAuth } from "./auth";
import { todayKey } from "./utils";
import type { CertificateData, ProgressState, QuizAttempt, StudyLogEntry } from "./types";

const EMPTY: ProgressState = {
  completedChapters: {},
  attempts: [],
  certificates: [],
  studyLog: [],
};

function progressKey(userId: string | null): string {
  return `em-progress-${userId || "guest"}`;
}

function loadLocal(userId: string | null): ProgressState {
  try {
    const raw = window.localStorage.getItem(progressKey(userId));
    if (raw) {
      const parsed = JSON.parse(raw) as ProgressState;
      return { ...EMPTY, ...parsed };
    }
  } catch {
    /* abaikan */
  }
  return { ...EMPTY, completedChapters: {}, attempts: [], certificates: [], studyLog: [] };
}

function saveLocal(userId: string | null, state: ProgressState): void {
  try {
    window.localStorage.setItem(progressKey(userId), JSON.stringify(state));
  } catch {
    /* abaikan */
  }
}

function mergeStates(a: ProgressState, b: ProgressState): ProgressState {
  const completed = { ...a.completedChapters };
  for (const [id, rec] of Object.entries(b.completedChapters)) {
    const cur = completed[id];
    completed[id] = cur ? { completedAt: cur.completedAt, bestScore: Math.max(cur.bestScore, rec.bestScore) } : rec;
  }
  const attemptIds = new Set(a.attempts.map((x) => x.id));
  const attempts = [...a.attempts, ...b.attempts.filter((x) => !attemptIds.has(x.id))];
  const certIds = new Set(a.certificates.map((x) => x.id));
  const certificates = [...a.certificates, ...b.certificates.filter((x) => !certIds.has(x.id))];
  const logMap = new Map<string, number>();
  for (const e of [...a.studyLog, ...b.studyLog]) logMap.set(e.date, (logMap.get(e.date) || 0) + e.minutes);
  const studyLog: StudyLogEntry[] = [...logMap.entries()].map(([date, minutes]) => ({ date, minutes }));
  return { completedChapters: completed, attempts, certificates, studyLog };
}

/** Sinkronisasi progres ke Supabase (best-effort; gagal diam-diam bila offline). */
async function syncToSupabase(userId: string, state: ProgressState): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) return;
  try {
    const progressRows = Object.entries(state.completedChapters).map(([chapterId, rec]) => ({
      user_id: userId,
      chapter_id: chapterId,
      completed: true,
      best_score: rec.bestScore,
      completed_at: rec.completedAt,
    }));
    if (progressRows.length > 0) await supabase.from("lesson_progress").upsert(progressRows, { onConflict: "user_id,chapter_id" });
    const attemptRows = state.attempts.map((a) => ({
      id: a.id,
      user_id: userId,
      chapter_id: a.chapterId || null,
      level: a.level || null,
      kind: a.kind,
      score: a.score,
      total: a.total,
      correct: a.correct,
      passed: a.passed,
      created_at: a.date,
    }));
    if (attemptRows.length > 0) await supabase.from("quiz_attempts").upsert(attemptRows, { onConflict: "id" });
    const certRows = state.certificates.map((c) => ({
      id: c.id,
      user_id: userId,
      level: c.level,
      user_name: c.userName,
      exam_score: c.score,
      issued_at: c.date,
    }));
    if (certRows.length > 0) await supabase.from("certificates").upsert(certRows, { onConflict: "id" });
    const logRows = state.studyLog.map((e) => ({ user_id: userId, date: e.date, minutes: e.minutes }));
    if (logRows.length > 0) await supabase.from("study_log").upsert(logRows, { onConflict: "user_id,date" });
  } catch {
    /* mode demo / offline: abaikan */
  }
}

async function loadFromSupabase(userId: string): Promise<ProgressState | null> {
  const supabase = getSupabase();
  if (!supabase) return null;
  try {
    const [p, a, c, s] = await Promise.all([
      supabase.from("lesson_progress").select("*").eq("user_id", userId),
      supabase.from("quiz_attempts").select("*").eq("user_id", userId),
      supabase.from("certificates").select("*").eq("user_id", userId),
      supabase.from("study_log").select("*").eq("user_id", userId),
    ]);
    const state: ProgressState = { ...EMPTY, completedChapters: {}, attempts: [], certificates: [], studyLog: [] };
    for (const row of p.data || []) {
      state.completedChapters[row.chapter_id] = { completedAt: row.completed_at, bestScore: row.best_score ?? 0 };
    }
    for (const row of a.data || []) {
      state.attempts.push({ id: row.id, chapterId: row.chapter_id || undefined, level: row.level || undefined, kind: row.kind, score: row.score, total: row.total, correct: row.correct, passed: row.passed, date: row.created_at });
    }
    for (const row of c.data || []) {
      state.certificates.push({ id: row.id, level: row.level, userName: row.user_name, date: row.issued_at, score: row.exam_score });
    }
    for (const row of s.data || []) {
      state.studyLog.push({ date: row.date, minutes: row.minutes });
    }
    return state;
  } catch {
    return null;
  }
}

interface ProgressContextValue {
  state: ProgressState;
  loading: boolean;
  isChapterCompleted: (chapterId: string) => boolean;
  bestScore: (chapterId: string) => number;
  recordAttempt: (attempt: QuizAttempt) => void;
  completeChapter: (chapterId: string, score: number) => void;
  awardCertificate: (cert: CertificateData) => void;
  revokeCertificate: (id: string) => void;
  logStudy: (minutes: number) => void;
  resetAll: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id || null;
  const [state, setState] = useState<ProgressState>(EMPTY);
  const [loading, setLoading] = useState(true);

  // Muat progres saat pengguna berubah.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const local = loadLocal(userId);
      let merged = local;
      if (isSupabaseConfigured && userId) {
        const remote = await loadFromSupabase(userId);
        if (remote && !cancelled) merged = mergeStates(local, remote);
      }
      if (!cancelled) {
        setState(merged);
        saveLocal(userId, merged);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  function persist(next: ProgressState): void {
    setState(next);
    saveLocal(userId, next);
    if (isSupabaseConfigured && userId) void syncToSupabase(userId, next);
  }

  function recordAttempt(attempt: QuizAttempt): void {
    persist({ ...state, attempts: [attempt, ...state.attempts] });
  }

  function completeChapter(chapterId: string, score: number): void {
    const prev = state.completedChapters[chapterId];
    persist({
      ...state,
      completedChapters: {
        ...state.completedChapters,
        [chapterId]: {
          completedAt: prev?.completedAt || new Date().toISOString(),
          bestScore: Math.max(prev?.bestScore || 0, score),
        },
      },
    });
  }

  function awardCertificate(cert: CertificateData): void {
    if (state.certificates.some((c) => c.id === cert.id)) return;
    persist({ ...state, certificates: [cert, ...state.certificates] });
  }

  function revokeCertificate(id: string): void {
    persist({ ...state, certificates: state.certificates.filter((c) => c.id !== id) });
  }

  function logStudy(minutes: number): void {
    const key = todayKey();
    const found = state.studyLog.find((e) => e.date === key);
    const studyLog = found
      ? state.studyLog.map((e) => (e.date === key ? { ...e, minutes: e.minutes + minutes } : e))
      : [...state.studyLog, { date: key, minutes }];
    persist({ ...state, studyLog });
  }

  function resetAll(): void {
    persist({ ...EMPTY, completedChapters: {}, attempts: [], certificates: [], studyLog: [] });
  }

  return (
    <ProgressContext.Provider
      value={{
        state,
        loading,
        isChapterCompleted: (chapterId) => Boolean(state.completedChapters[chapterId]),
        bestScore: (chapterId) => state.completedChapters[chapterId]?.bestScore || 0,
        recordAttempt,
        completeChapter,
        awardCertificate,
        revokeCertificate,
        logStudy,
        resetAll,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress harus dipakai di dalam <ProgressProvider>.");
  return ctx;
}
