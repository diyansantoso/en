"use client";

// Hafalan kosakata harian dengan pengulangan berjarak (Leitner 5 kotak):
// setiap hari ada kata baru + ulangan kata yang jatuh tempo (kemarin dst).
// Progres tersimpan di localStorage perangkat ini (lihat lib/srs.ts).

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Flame,
  GraduationCap,
  Keyboard,
  Layers,
  PartyPopper,
  RefreshCcw,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  Volume2,
  XCircle,
} from "lucide-react";
import { WORD_BANK, WORD_BANK_IDS, WORD_THEMES, getBankWord, type BankWord } from "../data/wordBank";
import {
  applyAnswer,
  defaultTargetForPath,
  dueWordIds,
  formatDateKey,
  hardWordIds,
  loadSrs,
  masteredCount,
  nextDueDate,
  nextNewWordIds,
  recordDay,
  resetSrs,
  saveSrs,
  streakDays,
  todayKey,
  type SrsState,
} from "../lib/srs";
import { useAgePath } from "../lib/agePath";
import { loadSpeechSettings, speak, speechSupported } from "../lib/speech";
import { AudioButton } from "./AudioButton";
import { cx } from "../lib/utils";
import { useFocusSession } from "../lib/focusSession";

// ─── Tipe sesi ───────────────────────────────────────────────────────────────

type QuizMode = "meaning" | "word" | "listen" | "spell";

interface SessionItem {
  word: BankWord;
  kind: "review" | "new" | "free";
  phase: "study" | "quiz";
  mode: QuizMode;
  /** Sudah pernah dijawab salah dalam sesi ini (ulangan dalam sesi). */
  retry: number;
}

interface SessionResult {
  newCount: number;
  reviewCount: number;
  correct: number;
  wrong: number;
  hardWords: BankWord[];
  free: boolean;
}

const MODES: QuizMode[] = ["meaning", "word", "listen", "spell"];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function canSpell(word: BankWord): boolean {
  return /^[a-z]{2,8}$/.test(word.en);
}

function pickMode(counter: number, word: BankWord): QuizMode {
  let mode = MODES[counter % MODES.length];
  if (mode === "spell" && !canSpell(word)) mode = "meaning";
  if (mode === "listen" && !speechSupported()) mode = "meaning";
  return mode;
}

/** Pilihan jawaban: kata benar + 3 pengecoh (se-tema bila cukup). */
function buildChoices(word: BankWord, mode: QuizMode): string[] {
  const label = (w: BankWord) => (mode === "meaning" ? w.idn : w.en);
  const correct = label(word);
  const sameTheme = shuffle(WORD_BANK.filter((w) => w.themeId === word.themeId && w.id !== word.id));
  const others = shuffle(WORD_BANK.filter((w) => w.themeId !== word.themeId));
  const distractors: string[] = [];
  for (const w of [...sameTheme, ...others]) {
    const l = label(w);
    if (l !== correct && !distractors.includes(l)) distractors.push(l);
    if (distractors.length >= 3) break;
  }
  return shuffle([correct, ...distractors]);
}

const PRAISE = ["Hebat! 🎉", "Pintar sekali! ⭐", "Betul! Kamu bisa! 💪", "Luar biasa! 🌈", "Tepat sekali! 🎯"];
const ENCOURAGE = ["Belum tepat, tidak apa-apa. Kita ulangi lagi ya! 💪", "Hampir! Kata ini akan muncul lagi di sesi ini.", "Tidak apa-apa, salah itu bagian dari belajar. 🌱"];

// ─── Komponen utama ──────────────────────────────────────────────────────────

export function VocabDaily() {
  const { pathId, path } = useAgePath();
  const kid = Boolean(path?.kid);
  const [state, setState] = useState<SrsState | null>(null);
  const [today, setToday] = useState<string>(() => todayKey());
  const [screen, setScreen] = useState<"home" | "session" | "summary">("home");
  const [queue, setQueue] = useState<SessionItem[]>([]);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<SessionResult | null>(null);
  const sessionRef = useRef<{
    free: boolean;
    attempted: Set<string>;
    newCount: number;
    reviewCount: number;
    correct: number;
    wrong: number;
    wrongIds: string[];
  } | null>(null);

  useEffect(() => {
    setState(loadSrs());
    setToday(todayKey());
  }, []);

  const target = state?.dailyTarget ?? defaultTargetForPath(pathId);
  const dueIds = useMemo(() => (state ? dueWordIds(state, today) : []), [state, today]);
  const newIds = useMemo(
    () => (state ? nextNewWordIds(state, WORD_BANK_IDS, target) : []),
    [state, target]
  );
  const doneToday = Boolean(state?.days[today]?.done);
  const streak = state ? streakDays(state, today) : 0;
  const mastered = state ? masteredCount(state) : 0;
  const learned = state ? Object.keys(state.words).length : 0;
  const hardIds = state ? hardWordIds(state) : [];
  useFocusSession(screen === "session");
  const upcoming = state ? nextDueDate(state, today) : null;

  const persist = useCallback((next: SrsState) => {
    setState(next);
    saveSrs(next);
  }, []);

  function setTarget(n: number) {
    if (!state) return;
    persist({ ...state, dailyTarget: n });
  }

  function startSession(free: boolean) {
    if (!state) return;
    let counter = 0;
    const items: SessionItem[] = [];
    if (free) {
      const learnedWords = shuffle(
        Object.keys(state.words)
          .map(getBankWord)
          .filter((w): w is BankWord => Boolean(w))
      ).slice(0, 10);
      const pool = learnedWords.length >= 4 ? learnedWords : shuffle(WORD_BANK).slice(0, 10);
      for (const word of pool) {
        items.push({ word, kind: "free", phase: "quiz", mode: pickMode(counter++, word), retry: 0 });
      }
    } else {
      // Ulangan jatuh tempo dulu, baru kata baru (belajar lalu diuji).
      for (const id of dueIds) {
        const word = getBankWord(id);
        if (word) items.push({ word, kind: "review", phase: "quiz", mode: pickMode(counter++, word), retry: 0 });
      }
      const newItems: SessionItem[] = [];
      for (const id of newIds) {
        const word = getBankWord(id);
        if (!word) continue;
        newItems.push({ word, kind: "new", phase: "study", mode: "meaning", retry: 0 });
        newItems.push({ word, kind: "new", phase: "quiz", mode: pickMode(counter++, word), retry: 0 });
      }
      // Selingi: kartu belajar kata baru, lalu kuisnya setelah beberapa item.
      const studies = newItems.filter((i) => i.phase === "study");
      const quizzes = newItems.filter((i) => i.phase === "quiz");
      items.push(...studies);
      items.push(...quizzes);
    }
    sessionRef.current = {
      free,
      attempted: new Set(),
      newCount: free ? 0 : newIds.length,
      reviewCount: free ? 0 : dueIds.length,
      correct: 0,
      wrong: 0,
      wrongIds: [],
    };
    setQueue(items);
    setIndex(0);
    setResult(null);
    setScreen("session");
  }

  /** Dipanggil saat sebuah soal dijawab. Mengembalikan benar/salah untuk UI. */
  function answerCurrent(correct: boolean) {
    const item = queue[index];
    const sess = sessionRef.current;
    if (!item || !sess || !state) return;
    const firstAttempt = !sess.attempted.has(item.word.id);
    if (firstAttempt) {
      sess.attempted.add(item.word.id);
      if (correct) sess.correct += 1;
      else {
        sess.wrong += 1;
        sess.wrongIds.push(item.word.id);
      }
      if (!sess.free) {
        // Jadwal hanya berubah dari jawaban pertama hari ini.
        persist(applyAnswer(state, item.word.id, correct, today));
      }
    }
    if (!correct && item.retry < 2) {
      // Ulangi lagi dalam sesi yang sama (belajar dulu, lalu diuji lagi).
      const retryStudy: SessionItem = { ...item, phase: "study", retry: item.retry + 1 };
      const retryQuiz: SessionItem = {
        ...item,
        phase: "quiz",
        mode: pickMode(item.retry + 1, item.word),
        retry: item.retry + 1,
      };
      setQueue((q) => [...q, retryStudy, retryQuiz]);
    }
  }

  function nextItem() {
    if (index + 1 >= queue.length) {
      finishSession();
    } else {
      setIndex(index + 1);
    }
  }

  function finishSession() {
    const sess = sessionRef.current;
    if (!sess || !state) return;
    if (!sess.free) {
      // Baca state terbaru dari localStorage (applyAnswer sudah menyimpannya).
      const latest = loadSrs();
      persist(
        recordDay(latest, today, {
          newWords: sess.newCount,
          reviews: sess.reviewCount,
          correct: sess.correct,
          wrong: sess.wrong,
          done: true,
        })
      );
    }
    setResult({
      newCount: sess.newCount,
      reviewCount: sess.reviewCount,
      correct: sess.correct,
      wrong: sess.wrong,
      hardWords: sess.wrongIds
        .map(getBankWord)
        .filter((w): w is BankWord => Boolean(w)),
      free: sess.free,
    });
    setScreen("summary");
  }

  function handleReset() {
    if (!window.confirm("Reset semua progres hafalan kosakata di perangkat ini? Streak dan jadwal ulangan akan hilang.")) return;
    persist(resetSrs());
    setScreen("home");
  }

  if (!state) {
    return <p className="py-16 text-center text-slate-500">Memuat hafalan kosakata…</p>;
  }

  if (screen === "session" && queue[index]) {
    return (
      <SessionView
        key={`${index}-${queue[index].word.id}-${queue[index].phase}-${queue[index].retry}`}
        item={queue[index]}
        position={index + 1}
        total={queue.length}
        kid={kid}
        onAnswer={answerCurrent}
        onNext={nextItem}
        onQuit={() => setScreen("home")}
      />
    );
  }

  if (screen === "summary" && result) {
    return (
      <SummaryView
        result={result}
        kid={kid}
        streak={streakDays(loadSrs(), today)}
        upcoming={nextDueDate(loadSrs(), today)}
        onHome={() => {
          setState(loadSrs());
          setScreen("home");
        }}
      />
    );
  }

  // ─── Layar utama ─────────────────────────────────────────────────────────
  const nextTheme = newIds.length > 0 ? getBankWord(newIds[0]) : undefined;
  return (
    <div className="mx-auto max-w-4xl">
      <div
        className={cx(
          "rounded-3xl p-5 text-white shadow-soft sm:p-8",
          kid ? "bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500" : "bg-navy-700"
        )}
      >
        <h1 className={cx("font-extrabold", kid ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl")}>
          🧠 Hafalan Kosakata Harian
        </h1>
        <p className={cx("mt-2 max-w-2xl leading-relaxed text-white/90", kid ? "text-base sm:text-lg" : "text-sm sm:text-base")}>
          {kid
            ? "Setiap hari kamu belajar kata baru, lalu mengulang kata kemarin supaya tidak lupa. Sedikit-sedikit, lama-lama jadi bukit! 🌱"
            : "Kata baru setiap hari ditambah ulangan berjarak (1, 3, 7, 14, lalu 30 hari) supaya kosakata benar-benar melekat."}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatBox icon={<Flame className="h-5 w-5" />} value={`${streak} hari`} label="Beruntun" />
          <StatBox icon={<GraduationCap className="h-5 w-5" />} value={String(mastered)} label="Kata dikuasai" />
          <StatBox icon={<Layers className="h-5 w-5" />} value={`${learned}/${WORD_BANK.length}`} label="Kata dipelajari" />
          <StatBox
            icon={<CalendarClock className="h-5 w-5" />}
            value={String(dueIds.length)}
            label="Ulangan hari ini"
          />
        </div>
      </div>

      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        {doneToday ? (
          <div className="text-center">
            <PartyPopper className="mx-auto h-10 w-10 text-amber-500" />
            <h2 className={cx("mt-2 font-extrabold text-navy-700", kid ? "text-2xl" : "text-xl")}>
              Target hari ini selesai! 🎉
            </h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
              {upcoming
                ? `Ulangan berikutnya ${formatDateKey(upcoming)}. Sampai jumpa besok, tetap semangat!`
                : "Semua kata sudah dipelajari. Luar biasa!"}
            </p>
            <button
              type="button"
              onClick={() => startSession(true)}
              className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-brand px-6 py-3 font-extrabold text-white transition hover:bg-brand-dark"
            >
              <RefreshCcw className="h-5 w-5" /> Latihan bebas (tanpa mengubah jadwal)
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className={cx("font-extrabold text-navy-700", kid ? "text-xl sm:text-2xl" : "text-lg")}>
                Sesi hari ini
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400">Kata baru per hari:</span>
                {[3, 5, 10].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setTarget(n)}
                    className={cx(
                      "min-h-[44px] min-w-[44px] rounded-xl px-3 text-sm font-extrabold transition",
                      target === n ? "bg-brand text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    )}
                    aria-pressed={target === n}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <ul className={cx("mt-3 space-y-1.5 text-slate-600", kid ? "text-base" : "text-sm")}>
              <li>
                🔁 <strong>{dueIds.length} kata ulangan</strong> jatuh tempo hari ini
                {dueIds.length > 0 ? " (dari kemarin dan hari-hari sebelumnya)" : " — belum ada, ini awal yang bagus!"}
              </li>
              <li>
                ✨ <strong>{newIds.length} kata baru</strong>
                {nextTheme ? (
                  <>
                    {" "}
                    dari tema <strong>{nextTheme.themeName}</strong>
                  </>
                ) : (
                  " — bank kata sudah habis dipelajari, hebat!"
                )}
              </li>
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs font-extrabold sm:grid-cols-4">
              {["🎯 Pilih arti", "🔤 Pilih kata", "🎧 Dengar kata", "⌨️ Ketik ejaan"].map((m) => (
                <span key={m} className="rounded-xl bg-slate-50 px-2 py-2.5 text-slate-600">{m}</span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => startSession(false)}
              disabled={dueIds.length === 0 && newIds.length === 0}
              className="em-sticky-start mt-4 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-3 text-base font-extrabold text-white transition hover:bg-brand-dark disabled:opacity-40 sm:w-auto"
            >
              Mulai sesi hari ini <ArrowRight className="h-5 w-5" />
            </button>
          </>
        )}
        <p className="mt-4 text-xs leading-relaxed text-slate-400">
          Progres hafalan tersimpan di perangkat ini (browser ini), jadi gunakan perangkat yang sama setiap hari
          supaya streak dan jadwal ulanganmu tidak terputus.
        </p>
      </div>

      {hardIds.length > 0 && (
        <div className="mt-5 rounded-3xl border border-rose-200 bg-rose-50 p-5 sm:p-6">
          <h2 className="font-extrabold text-rose-700">📌 Kata yang masih sulit</h2>
          <p className="mt-1 text-sm text-rose-600">
            Kata-kata ini paling sering salah. Mereka akan terus diulang sampai kamu hafal.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {hardIds.map((id) => {
              const w = getBankWord(id);
              if (!w) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-navy-700 shadow-sm"
                >
                  {w.emoji} {w.en} <span className="font-medium text-slate-400">= {w.idn}</span>
                </span>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <h2 className="font-extrabold text-navy-700">🗂️ Bank kata ({WORD_BANK.length} kata dasar)</h2>
        <p className="mt-1 text-sm text-slate-500">
          Urutan dari yang paling dasar. Kata baru setiap hari diambil mengikuti urutan ini.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {WORD_THEMES.map((theme) => {
            const done = theme.words.filter((w) => state.words[w.id]).length;
            return (
              <div key={theme.id} className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5">
                <span className="min-w-0 truncate text-sm font-bold text-navy-700">
                  {theme.emoji} {theme.name}
                </span>
                <span className="shrink-0 text-xs font-bold text-slate-400">
                  {done}/{theme.words.length}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/vocabulary" className="text-sm font-bold text-brand hover:underline">
          Lihat semua kosakata dari bab →
        </Link>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-bold text-slate-400 transition hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 className="h-4 w-4" /> Reset progres hafalan
        </button>
      </div>
    </div>
  );
}

function StatBox({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white/15 px-3 py-3 text-center backdrop-blur">
      <div className="flex items-center justify-center gap-1.5 font-extrabold">
        {icon}
        <span className="text-lg leading-none sm:text-xl">{value}</span>
      </div>
      <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-white/80">{label}</p>
    </div>
  );
}

// ─── Tampilan sesi ───────────────────────────────────────────────────────────

function SessionView({
  item,
  position,
  total,
  kid,
  onAnswer,
  onNext,
  onQuit,
}: {
  item: SessionItem;
  position: number;
  total: number;
  kid: boolean;
  onAnswer: (correct: boolean) => void;
  onNext: () => void;
  onQuit: () => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const choices = useMemo(
    () => (item.phase === "quiz" && item.mode !== "spell" ? buildChoices(item.word, item.mode) : []),
    [item]
  );
  const correctLabel = item.mode === "meaning" ? item.word.idn : item.word.en;
  const praise = useMemo(() => PRAISE[Math.floor(Math.random() * PRAISE.length)], []);
  const encourage = useMemo(() => ENCOURAGE[Math.floor(Math.random() * ENCOURAGE.length)], []);

  useEffect(() => {
    if (item.phase === "quiz" && item.mode === "listen") {
      speak(item.word.en, loadSpeechSettings());
    }
  }, [item]);

  function submit(correct: boolean) {
    if (feedback !== null) return;
    setFeedback(correct);
    onAnswer(correct);
  }

  const kindLabel =
    item.kind === "review" ? "🔁 Ulangan" : item.kind === "new" ? "✨ Kata baru" : "🎲 Latihan bebas";
  const big = kid ? "em-session-big text-4xl sm:text-5xl" : "em-session-big text-3xl sm:text-4xl";

  return (
    <div className="em-session mx-auto w-full max-w-2xl">
      <div className="flex items-center justify-between gap-3">
        <span className="truncate rounded-full bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-600">
          {kindLabel} · {item.word.themeName}
        </span>
        <span className="text-sm font-bold text-slate-400">
          {position} / {total}
        </span>
        <button
          type="button"
          onClick={onQuit}
          className="min-h-[44px] rounded-xl px-3 text-sm font-bold text-slate-400 hover:bg-slate-100"
        >
          Keluar
        </button>
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-brand transition-all"
          style={{ width: `${Math.min(100, ((position - 1) / Math.max(1, total)) * 100)}%` }}
        />
      </div>

      <div className="em-session-scroll">
      {item.phase === "study" ? (
        <div className="mt-5">
          <p className={cx("text-center font-bold text-slate-500", kid && "text-lg")}>
            {item.retry > 0 ? "Ayo ingat lagi kata ini 👇" : "Kata baru! Ketuk kartu untuk melihat artinya 👇"}
          </p>
          <button
            type="button"
            onClick={() => setFlipped(!flipped)}
            className={cx(
              "em-session-card mt-3 flex min-h-[220px] w-full flex-col items-center justify-center rounded-3xl border-2 p-5 text-center shadow-card transition",
              flipped
                ? "border-emerald-300 bg-emerald-50"
                : kid
                  ? "border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50"
                  : "border-slate-200 bg-white"
            )}
            aria-label={flipped ? "Kartu arti, ketuk untuk membalik" : "Kartu kata, ketuk untuk membalik"}
          >
            {!flipped ? (
              <>
                <span className="text-6xl" aria-hidden>{item.word.emoji}</span>
                <span className={cx("mt-3 font-extrabold text-navy-700", big)}>{item.word.en}</span>
                <span className="mt-2 text-sm font-semibold text-slate-400">Ketuk untuk melihat arti</span>
              </>
            ) : (
              <>
                <span className="text-5xl" aria-hidden>{item.word.emoji}</span>
                <span className={cx("mt-2 font-extrabold text-emerald-700", big)}>{item.word.idn}</span>
                <span className="mt-3 text-base font-semibold text-navy-700">“{item.word.exampleEn}”</span>
                <span className="text-sm text-slate-500">{item.word.exampleId}</span>
              </>
            )}
          </button>
          <div className="mt-4 flex items-center justify-center gap-3">
            <AudioButton text={item.word.en} label="Dengarkan kata" />
            <AudioButton text={item.word.exampleEn} label="Dengarkan contoh" />
          </div>
          <button
            type="button"
            onClick={onNext}
            className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-3 text-base font-extrabold text-white transition hover:bg-brand-dark"
          >
            {flipped ? "Sudah ingat, lanjut! 🚀" : "Lanjut"} <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      ) : (
        <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          {item.mode === "meaning" && (
            <>
              <p className={cx("text-center font-bold text-slate-500", kid && "text-lg")}>Apa arti kata ini?</p>
              <p className="mt-2 text-center text-5xl" aria-hidden>{item.word.emoji}</p>
              <p className={cx("mt-1 text-center font-extrabold text-navy-700", big)}>{item.word.en}</p>
              <div className="mt-3 flex justify-center">
                <AudioButton text={item.word.en} label="Dengarkan" />
              </div>
            </>
          )}
          {item.mode === "word" && (
            <>
              <p className={cx("text-center font-bold text-slate-500", kid && "text-lg")}>
                Bahasa Inggrisnya apa?
              </p>
              <p className="mt-2 text-center text-5xl" aria-hidden>{item.word.emoji}</p>
              <p className={cx("mt-1 text-center font-extrabold text-navy-700", big)}>{item.word.idn}</p>
            </>
          )}
          {item.mode === "listen" && (
            <>
              <p className={cx("text-center font-bold text-slate-500", kid && "text-lg")}>
                Dengarkan, lalu pilih kata yang kamu dengar 🎧
              </p>
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => speak(item.word.en, loadSpeechSettings())}
                  className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl bg-navy-700 px-6 py-3 text-base font-extrabold text-white transition hover:bg-navy-600"
                >
                  <Volume2 className="h-6 w-6" /> Putar suara
                </button>
              </div>
            </>
          )}
          {item.mode === "spell" && (
            <>
              <p className={cx("text-center font-bold text-slate-500", kid && "text-lg")}>
                Ketik Bahasa Inggrisnya ✍️
              </p>
              <p className="mt-2 text-center text-5xl" aria-hidden>{item.word.emoji}</p>
              <p className={cx("mt-1 text-center font-extrabold text-navy-700", big)}>{item.word.idn}</p>
              <div className="mt-3 flex justify-center">
                <AudioButton text={item.word.en} label="Dengarkan bunyinya" />
              </div>
              <form
                className="mx-auto mt-4 flex max-w-sm gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  submit(typed.trim().toLowerCase() === item.word.en.toLowerCase());
                }}
              >
                <input
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  disabled={feedback !== null}
                  autoComplete="off"
                  autoCapitalize="none"
                  placeholder="Ketik di sini…"
                  className="min-h-[52px] min-w-0 flex-1 rounded-2xl border-2 border-slate-200 px-4 text-center text-lg font-bold text-navy-700 outline-none focus:border-brand"
                />
                <button
                  type="submit"
                  disabled={feedback !== null || typed.trim() === ""}
                  className="inline-flex min-h-[52px] items-center gap-1.5 rounded-2xl bg-brand px-4 font-extrabold text-white transition hover:bg-brand-dark disabled:opacity-40"
                >
                  <Keyboard className="h-5 w-5" /> Cek
                </button>
              </form>
            </>
          )}

          {item.mode !== "spell" && (
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {choices.map((choice) => {
                const isCorrect = choice === correctLabel;
                const isPicked = picked === choice;
                return (
                  <button
                    key={choice}
                    type="button"
                    disabled={feedback !== null}
                    onClick={() => {
                      setPicked(choice);
                      submit(isCorrect);
                    }}
                    className={cx(
                      "min-h-[52px] rounded-2xl border-2 px-4 py-3 font-extrabold transition",
                      kid ? "text-lg" : "text-base",
                      feedback === null
                        ? "border-slate-200 bg-slate-50 text-navy-700 hover:border-brand hover:bg-brand-light"
                        : isCorrect
                          ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                          : isPicked
                            ? "border-rose-400 bg-rose-50 text-rose-700"
                            : "border-slate-100 bg-white text-slate-400"
                    )}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
          )}

          {feedback !== null && (
            <div
              className={cx(
                "mt-5 rounded-2xl p-4 text-center",
                feedback ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
              )}
              role="status"
            >
              <p className={cx("flex items-center justify-center gap-2 font-extrabold", kid ? "text-xl" : "text-lg")}>
                {feedback ? <CheckCircle2 className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
                {feedback ? praise : encourage}
              </p>
              <p className="mt-1.5 text-sm font-semibold">
                {item.word.emoji} <strong>{item.word.en}</strong> = {item.word.idn} · “{item.word.exampleEn}” (
                {item.word.exampleId})
              </p>
              <button
                type="button"
                onClick={onNext}
                className="mt-3 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-navy-700 px-6 py-2.5 font-extrabold text-white transition hover:bg-navy-600"
              >
                Lanjut <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      )}
      </div>
    </div>
  );
}

// ─── Ringkasan akhir sesi ────────────────────────────────────────────────────

function SummaryView({
  result,
  kid,
  streak,
  upcoming,
  onHome,
}: {
  result: SessionResult;
  kid: boolean;
  streak: number;
  upcoming: string | null;
  onHome: () => void;
}) {
  const total = result.correct + result.wrong;
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div
        className={cx(
          "rounded-3xl p-6 text-white shadow-soft sm:p-8",
          kid ? "bg-gradient-to-br from-emerald-400 to-teal-600" : "bg-navy-700"
        )}
      >
        <PartyPopper className="mx-auto h-12 w-12" />
        <h1 className={cx("mt-2 font-extrabold", kid ? "text-3xl" : "text-2xl")}>
          {result.free ? "Latihan bebas selesai!" : "Sesi hari ini selesai! 🎉"}
        </h1>
        <p className="mt-1 text-white/90">
          {result.correct} dari {total} jawaban pertama benar
          {streak > 0 && !result.free ? ` · 🔥 ${streak} hari beruntun` : ""}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
          <Sparkles className="mx-auto h-6 w-6 text-amber-500" />
          <p className="mt-1 text-2xl font-extrabold text-navy-700">{result.newCount}</p>
          <p className="text-xs font-bold text-slate-400">Kata baru</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
          <RotateCcw className="mx-auto h-6 w-6 text-brand" />
          <p className="mt-1 text-2xl font-extrabold text-navy-700">{result.reviewCount}</p>
          <p className="text-xs font-bold text-slate-400">Ulangan</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
          <Target className="mx-auto h-6 w-6 text-emerald-500" />
          <p className="mt-1 text-2xl font-extrabold text-navy-700">
            {result.correct}/{total}
          </p>
          <p className="text-xs font-bold text-slate-400">Benar</p>
        </div>
      </div>

      {result.hardWords.length > 0 && (
        <div className="mt-5 rounded-3xl border border-rose-200 bg-rose-50 p-5 text-left">
          <h2 className="font-extrabold text-rose-700">📌 Masih perlu diulang besok</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {result.hardWords.map((w) => (
              <span
                key={w.id}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-navy-700 shadow-sm"
              >
                {w.emoji} {w.en} <span className="font-medium text-slate-400">= {w.idn}</span>
              </span>
            ))}
          </div>
          <p className="mt-2 text-sm text-rose-600">
            Tidak apa-apa! Kata-kata ini akan muncul lagi besok sampai kamu hafal. 💪
          </p>
        </div>
      )}

      {!result.free && upcoming && (
        <p className="mt-5 text-sm font-semibold text-slate-500">
          📅 Ulangan berikutnya: {formatDateKey(upcoming)}. Jangan lupa kembali besok ya!
        </p>
      )}

      <button
        type="button"
        onClick={onHome}
        className="mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-brand px-8 py-3 text-base font-extrabold text-white transition hover:bg-brand-dark"
      >
        Kembali ke hafalan harian
      </button>
    </div>
  );
}
