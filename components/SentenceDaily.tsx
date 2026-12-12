"use client";

// Kalimat Harian: bank kalimat percakapan sehari-hari + hafalan dengan
// repetisi berjarak Leitner 5 kotak (1/3/7/14/30 hari). Mode latihan:
// flashcard, dengar-pilih arti, susun kata, lengkapi kata hilang (cloze),
// dan percakapan tanya-jawab. Progres di localStorage (lib/sentenceSrs.ts).

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Flame,
  GraduationCap,
  Layers,
  MessagesSquare,
  PartyPopper,
  RefreshCcw,
  Search,
  Star,
  Trash2,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  SENTENCE_BANK,
  SENTENCE_BANK_IDS,
  SENTENCE_THEMES,
  getSentence,
  type DailySentence,
  type SentenceType,
} from "../data/sentenceBank";
import {
  applyGrade,
  dueSentenceIds,
  loadSentenceSrs,
  nextNewSentenceIds,
  nextSentenceDueDate,
  resetSentenceSrs,
  saveSentenceSrs,
  sentenceStats,
  sentenceStreak,
  toggleFavorite,
  type Grade,
  type SentenceSrsState,
} from "../lib/sentenceSrs";
import { formatDateKey, todayKey } from "../lib/srs";
import { loadSpeechSettings, speak, speechSupported } from "../lib/speech";
import { AudioButton } from "./AudioButton";
import { cx } from "../lib/utils";
import { useFocusSession } from "../lib/focusSession";

type QuizMode = "flashcard" | "listen" | "order" | "cloze" | "conversation";
const MODES: QuizMode[] = ["flashcard", "listen", "order", "cloze", "conversation"];
const MODE_LABEL: Record<QuizMode, string> = {
  flashcard: "🃏 Flashcard",
  listen: "🎧 Dengar & pilih arti",
  order: "🧩 Susun kata",
  cloze: "✏️ Lengkapi kata",
  conversation: "💬 Percakapan",
};

interface SessionItem {
  sentence: DailySentence;
  kind: "review" | "new" | "free";
  phase: "study" | "quiz";
  mode: QuizMode;
  retry: number;
}

interface SessionResult {
  newCount: number;
  reviewCount: number;
  correct: number;
  wrong: number;
  hard: DailySentence[];
  free: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickMode(counter: number, s: DailySentence): QuizMode {
  let mode = MODES[counter % MODES.length];
  if (mode === "listen" && !speechSupported()) mode = "flashcard";
  if (mode === "conversation" && !s.replyEn) mode = "flashcard";
  if (mode === "order" && s.en.split(/\s+/).length < 3) mode = "flashcard";
  return mode;
}

/** Pilihan arti (mode dengar): arti benar + 3 pengecoh se-tema bila cukup. */
function meaningChoices(s: DailySentence): string[] {
  const same = shuffle(SENTENCE_BANK.filter((x) => x.themeId === s.themeId && x.id !== s.id));
  const others = shuffle(SENTENCE_BANK.filter((x) => x.themeId !== s.themeId));
  const out: string[] = [];
  for (const x of [...same, ...others]) {
    if (x.idn !== s.idn && !out.includes(x.idn)) out.push(x.idn);
    if (out.length >= 3) break;
  }
  return shuffle([s.idn, ...out]);
}

/** Pilihan jawaban percakapan: jawaban benar + jawaban pertanyaan lain. */
function replyChoices(s: DailySentence): string[] {
  const pool = shuffle(
    SENTENCE_BANK.filter((x) => x.id !== s.id && x.replyEn && x.replyEn !== s.replyEn)
  );
  const sameTheme = pool.filter((x) => x.themeId === s.themeId);
  const out: string[] = [];
  for (const x of [...sameTheme, ...pool]) {
    if (x.replyEn && !out.includes(x.replyEn)) out.push(x.replyEn);
    if (out.length >= 3) break;
  }
  return shuffle([s.replyEn as string, ...out]);
}

const WORD_RE = /[A-Za-z']+/g;

/** Kata yang dihilangkan untuk cloze: kata terpanjang (>3 huruf), bukan pertama bila bisa. */
function clozeTarget(s: DailySentence): { blanked: string; answer: string } {
  const words = s.en.match(WORD_RE) ?? [];
  const candidates = words.filter((w) => w.replace(/'/g, "").length > 3);
  const pool = candidates.length > 0 ? candidates : words;
  const answer = [...pool].sort((a, b) => b.length - a.length)[0] ?? words[0] ?? "";
  const blanked = s.en.replace(new RegExp(`\\b${answer.replace(/'/g, "\\'")}\\b`), "_____");
  return { blanked, answer };
}

function clozeChoices(s: DailySentence, answer: string): string[] {
  const words = new Set<string>();
  for (const x of shuffle(SENTENCE_BANK)) {
    if (x.id === s.id) continue;
    for (const w of x.en.match(WORD_RE) ?? []) {
      if (w.length > 3 && w.toLowerCase() !== answer.toLowerCase()) words.add(w.toLowerCase());
    }
    if (words.size >= 40) break;
  }
  const distractors = shuffle([...words]).slice(0, 3);
  const cap = /^[A-Z]/.test(answer);
  const fmt = (w: string) => (cap ? w.charAt(0).toUpperCase() + w.slice(1) : w);
  return shuffle([answer, ...distractors.map(fmt)]);
}

export function SentenceDaily() {
  const [state, setState] = useState<SentenceSrsState | null>(null);
  const [today, setToday] = useState<string>(() => todayKey());
  const [screen, setScreen] = useState<"home" | "session" | "summary">("home");
  useFocusSession(screen === "session");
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
    setState(loadSentenceSrs());
    setToday(todayKey());
  }, []);

  const persist = useCallback((next: SentenceSrsState) => {
    setState(next);
    saveSentenceSrs(next);
  }, []);

  const target = state?.dailyTarget ?? 10;
  const dueIds = useMemo(() => (state ? dueSentenceIds(state, today) : []), [state, today]);
  const newIds = useMemo(
    () => (state ? nextNewSentenceIds(state, SENTENCE_BANK_IDS, target) : []),
    [state, target]
  );
  const doneToday = Boolean(state?.days[today]?.done);
  const streak = state ? sentenceStreak(state, today) : 0;
  const stats = state ? sentenceStats(state) : { mastered: 0, learning: 0, learned: 0 };
  const upcoming = state ? nextSentenceDueDate(state, today) : null;

  function startSession(free: boolean) {
    if (!state) return;
    let counter = 0;
    const items: SessionItem[] = [];
    if (free) {
      const learned = shuffle(
        Object.keys(state.sentences)
          .map(getSentence)
          .filter((s): s is DailySentence => Boolean(s))
      ).slice(0, 10);
      const pool = learned.length >= 4 ? learned : shuffle(SENTENCE_BANK).slice(0, 10);
      for (const sentence of pool) {
        items.push({ sentence, kind: "free", phase: "quiz", mode: pickMode(counter++, sentence), retry: 0 });
      }
    } else {
      // Ulangan jatuh tempo didahulukan, baru kalimat baru.
      for (const id of dueIds) {
        const sentence = getSentence(id);
        if (sentence)
          items.push({ sentence, kind: "review", phase: "quiz", mode: pickMode(counter++, sentence), retry: 0 });
      }
      const studies: SessionItem[] = [];
      const quizzes: SessionItem[] = [];
      for (const id of newIds) {
        const sentence = getSentence(id);
        if (!sentence) continue;
        studies.push({ sentence, kind: "new", phase: "study", mode: "flashcard", retry: 0 });
        quizzes.push({ sentence, kind: "new", phase: "quiz", mode: pickMode(counter++, sentence), retry: 0 });
      }
      items.push(...studies, ...quizzes);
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

  function gradeCurrent(grade: Grade) {
    const item = queue[index];
    const sess = sessionRef.current;
    if (!item || !sess || !state) return;
    const firstAttempt = !sess.attempted.has(item.sentence.id);
    if (firstAttempt) {
      sess.attempted.add(item.sentence.id);
      if (grade === "again") {
        sess.wrong += 1;
        sess.wrongIds.push(item.sentence.id);
      } else {
        sess.correct += 1;
      }
      if (!sess.free) {
        persist(applyGrade(loadSentenceSrs(), item.sentence.id, grade, today));
      }
    }
    if (grade === "again" && item.retry < 2) {
      setQueue((q) => [
        ...q,
        { ...item, phase: "study", mode: "flashcard", retry: item.retry + 1 },
        { ...item, phase: "quiz", mode: pickMode(item.retry + 1, item.sentence), retry: item.retry + 1 },
      ]);
    }
  }

  function nextItem() {
    if (index + 1 >= queue.length) finishSession();
    else setIndex(index + 1);
  }

  function finishSession() {
    const sess = sessionRef.current;
    if (!sess) return;
    if (!sess.free) {
      const latest = loadSentenceSrs();
      persist({
        ...latest,
        days: {
          ...latest.days,
          [today]: {
            newWords: sess.newCount,
            reviews: sess.reviewCount,
            correct: sess.correct,
            wrong: sess.wrong,
            done: true,
          },
        },
      });
    }
    setResult({
      newCount: sess.newCount,
      reviewCount: sess.reviewCount,
      correct: sess.correct,
      wrong: sess.wrong,
      hard: sess.wrongIds.map(getSentence).filter((s): s is DailySentence => Boolean(s)),
      free: sess.free,
    });
    setScreen("summary");
  }

  function handleReset() {
    if (!window.confirm("Reset semua progres hafalan kalimat harian di perangkat ini? Streak, favorit, dan jadwal ulangan akan hilang."))
      return;
    persist(resetSentenceSrs());
    setScreen("home");
  }

  if (!state) return <p className="py-16 text-center text-slate-500">Memuat kalimat harian…</p>;

  if (screen === "session" && queue[index]) {
    return (
      <SessionView
        key={`${index}-${queue[index].sentence.id}-${queue[index].phase}-${queue[index].retry}`}
        item={queue[index]}
        position={index + 1}
        total={queue.length}
        onGrade={gradeCurrent}
        onNext={nextItem}
        onQuit={() => setScreen("home")}
      />
    );
  }

  if (screen === "summary" && result) {
    const total = result.correct + result.wrong;
    return (
      <div className="mx-auto max-w-2xl text-center">
        <div className="rounded-3xl bg-navy-700 p-6 text-white shadow-soft sm:p-8">
          <PartyPopper className="mx-auto h-12 w-12" />
          <h1 className="mt-2 text-2xl font-extrabold">
            {result.free ? "Latihan bebas selesai!" : "Sesi kalimat hari ini selesai! 🎉"}
          </h1>
          <p className="mt-1 text-white/90">
            {result.correct} dari {total} kalimat dinilai bisa
            {!result.free && streak > 0 ? ` · 🔥 ${streak} hari beruntun` : ""}
          </p>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          <SummaryBox value={result.newCount} label="Kalimat baru" />
          <SummaryBox value={result.reviewCount} label="Ulangan" />
          <SummaryBox value={`${result.correct}/${total}`} label="Bisa" />
        </div>
        {result.hard.length > 0 && (
          <div className="mt-5 rounded-3xl border border-rose-200 bg-rose-50 p-5 text-left">
            <h2 className="font-extrabold text-rose-700">📌 Diulang lagi besok</h2>
            <ul className="mt-2 space-y-1.5 text-sm font-semibold text-navy-700">
              {result.hard.map((s) => (
                <li key={s.id}>
                  “{s.en}” <span className="font-medium text-slate-500">= {s.idn}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {!result.free && upcoming && (
          <p className="mt-5 text-sm font-semibold text-slate-500">
            📅 Ulangan berikutnya: {formatDateKey(upcoming)}.
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            setState(loadSentenceSrs());
            setScreen("home");
          }}
          className="mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-brand px-8 py-3 text-base font-extrabold text-white transition hover:bg-brand-dark"
        >
          Kembali ke kalimat harian
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="rounded-3xl bg-navy-700 p-6 text-white shadow-soft sm:p-8">
        <h1 className="flex items-center gap-2.5 text-2xl font-extrabold sm:text-3xl">
          <MessagesSquare className="h-8 w-8 shrink-0" /> Kalimat Harian
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
          {SENTENCE_BANK.length} kalimat percakapan yang paling sering dipakai — pertanyaan, jawaban,
          pernyataan, dan ungkapan. Hafalkan sedikit demi sedikit, lalu ulangi berjarak
          (1, 3, 7, 14, 30 hari) supaya benar-benar melekat.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatBox icon={<Flame className="h-5 w-5" />} value={`${streak} hari`} label="Beruntun" />
          <StatBox icon={<GraduationCap className="h-5 w-5" />} value={String(stats.mastered)} label="Dikuasai" />
          <StatBox icon={<Layers className="h-5 w-5" />} value={String(stats.learning)} label="Sedang belajar" />
          <StatBox icon={<CalendarClock className="h-5 w-5" />} value={String(dueIds.length)} label="Jatuh tempo" />
        </div>
      </div>

      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        {doneToday ? (
          <div className="text-center">
            <PartyPopper className="mx-auto h-10 w-10 text-amber-500" />
            <h2 className="mt-2 text-xl font-extrabold text-navy-700">Target kalimat hari ini selesai! 🎉</h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
              {upcoming
                ? `Ulangan berikutnya ${formatDateKey(upcoming)}. Sampai jumpa besok!`
                : "Semua kalimat sudah dipelajari. Luar biasa!"}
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
              <h2 className="text-lg font-extrabold text-navy-700">Sesi hari ini</h2>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400">Kalimat baru/hari:</span>
                {[5, 10, 15, 20].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => persist({ ...state, dailyTarget: n })}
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
            <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
              <li>
                🔁 <strong>{dueIds.length} kalimat ulangan</strong> jatuh tempo hari ini
                {dueIds.length === 0 ? " — belum ada, awal yang bagus!" : " (didahulukan)"}
              </li>
              <li>
                ✨ <strong>{newIds.length} kalimat baru</strong>
                {newIds.length > 0 && getSentence(newIds[0])
                  ? <> dari tema <strong>{getSentence(newIds[0])?.themeName}</strong></>
                  : " — bank kalimat sudah habis, hebat!"}
              </li>
              <li>🎯 Mode bergantian: flashcard, dengar-pilih arti, susun kata, lengkapi kata, percakapan tanya-jawab.</li>
            </ul>
            <button
              type="button"
              onClick={() => startSession(false)}
              disabled={dueIds.length === 0 && newIds.length === 0}
              className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-3 text-base font-extrabold text-white transition hover:bg-brand-dark disabled:opacity-40 sm:w-auto"
            >
              Mulai sesi hari ini <ArrowRight className="h-5 w-5" />
            </button>
          </>
        )}
        <p className="mt-4 text-xs leading-relaxed text-slate-400">
          Progres tersimpan di perangkat ini (browser ini). Nilai tiap kalimat Lagi / Sulit / Bagus / Mudah —
          penilaian itulah yang mengatur kapan kalimat diulang lagi.
        </p>
      </div>

      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <h2 className="font-extrabold text-navy-700">🗂️ Tema kalimat ({SENTENCE_BANK.length} kalimat)</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {SENTENCE_THEMES.map((theme) => {
            const done = theme.sentences.filter((s) => state.sentences[s.id]).length;
            return (
              <div key={theme.id} className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5">
                <span className="min-w-0 truncate text-sm font-bold text-navy-700">
                  {theme.emoji} {theme.name}
                </span>
                <span className="shrink-0 text-xs font-bold text-slate-400">
                  {done}/{theme.sentences.length}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <BrowseBank state={state} onToggleFavorite={(id) => persist(toggleFavorite(loadSentenceSrs(), id))} />

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-bold text-slate-400 transition hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 className="h-4 w-4" /> Reset progres kalimat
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

function SummaryBox({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
      <p className="text-2xl font-extrabold text-navy-700">{value}</p>
      <p className="text-xs font-bold text-slate-400">{label}</p>
    </div>
  );
}

// ─── Jelajahi bank ───────────────────────────────────────────────────────────

function BrowseBank({
  state,
  onToggleFavorite,
}: {
  state: SentenceSrsState;
  onToggleFavorite: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [themeId, setThemeId] = useState("all");
  const [type, setType] = useState<"all" | SentenceType>("all");
  const [level, setLevel] = useState<"all" | "A1" | "A2">("all");
  const [favOnly, setFavOnly] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SENTENCE_BANK.filter((s) => {
      if (themeId !== "all" && s.themeId !== themeId) return false;
      if (type !== "all" && s.type !== type) return false;
      if (level !== "all" && s.level !== level) return false;
      if (favOnly && !state.favorites.includes(s.id)) return false;
      if (q && !`${s.en} ${s.idn}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, themeId, type, level, favOnly, state.favorites]);

  const visible = showAll ? filtered : filtered.slice(0, 30);
  const selectCls =
    "min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none focus:border-brand";

  return (
    <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
      <h2 className="font-extrabold text-navy-700">🔍 Jelajahi semua kalimat</h2>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <label className="relative sm:col-span-2 lg:col-span-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari kalimat / arti…"
            className="min-h-[44px] w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm font-medium outline-none focus:border-brand"
          />
        </label>
        <select value={themeId} onChange={(e) => setThemeId(e.target.value)} className={selectCls} aria-label="Filter tema">
          <option value="all">Semua tema</option>
          {SENTENCE_THEMES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.emoji} {t.name}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as "all" | SentenceType)}
          className={selectCls}
          aria-label="Filter jenis"
        >
          <option value="all">Semua jenis</option>
          <option value="Pertanyaan">Pertanyaan</option>
          <option value="Jawaban">Jawaban</option>
          <option value="Pernyataan">Pernyataan</option>
          <option value="Ungkapan">Ungkapan</option>
        </select>
        <div className="flex gap-2">
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as "all" | "A1" | "A2")}
            className={cx(selectCls, "flex-1")}
            aria-label="Filter level"
          >
            <option value="all">A1 + A2</option>
            <option value="A1">A1</option>
            <option value="A2">A2</option>
          </select>
          <button
            type="button"
            onClick={() => setFavOnly(!favOnly)}
            aria-pressed={favOnly}
            className={cx(
              "inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-extrabold transition",
              favOnly ? "bg-amber-400 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            <Star className="h-4 w-4" /> Favorit
          </button>
        </div>
      </div>

      <p className="mt-3 text-xs font-bold text-slate-400">
        Menampilkan {visible.length} dari {filtered.length} kalimat
      </p>
      <div className="mt-3 grid gap-3">
        {visible.map((s) => {
          const progress = state.sentences[s.id];
          const fav = state.favorites.includes(s.id);
          return (
            <article key={s.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-base font-extrabold text-navy-700 sm:text-lg">{s.en}</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-600">{s.idn}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(s.id)}
                  aria-label={fav ? "Hapus dari favorit" : "Tandai favorit"}
                  aria-pressed={fav}
                  className={cx(
                    "flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl transition",
                    fav ? "bg-amber-100 text-amber-500" : "bg-white text-slate-300 hover:text-amber-400"
                  )}
                >
                  <Star className={cx("h-5 w-5", fav && "fill-amber-400")} />
                </button>
              </div>
              {s.replyEn && (
                <p className="mt-2 rounded-xl bg-white px-3 py-2 text-sm text-slate-600">
                  💬 <strong className="text-navy-700">{s.replyEn}</strong>
                  {s.replyIdn ? <span className="text-slate-400"> — {s.replyIdn}</span> : null}
                </p>
              )}
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{s.context}</p>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-extrabold text-brand-dark">
                  {s.themeName}
                </span>
                <span className="rounded-full bg-slate-200 px-2.5 py-1 text-[11px] font-extrabold text-slate-600">
                  {s.type}
                </span>
                <span className="rounded-full bg-slate-200 px-2.5 py-1 text-[11px] font-extrabold text-slate-600">
                  {s.level}
                </span>
                <span
                  className={cx(
                    "rounded-full px-2.5 py-1 text-[11px] font-extrabold",
                    !progress
                      ? "bg-white text-slate-400"
                      : progress.box >= 4
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                  )}
                >
                  {!progress
                    ? "Belum dipelajari"
                    : progress.box >= 4
                      ? `✅ Dikuasai (kotak ${progress.box})`
                      : `📚 Kotak ${progress.box} · ulangan ${progress.due}`}
                </span>
                <span className="ml-auto">
                  <AudioButton text={s.en} label="Dengarkan" size="sm" />
                </span>
              </div>
            </article>
          );
        })}
        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm font-semibold text-slate-400">
            Tidak ada kalimat yang cocok. Coba ubah kata kunci atau filternya.
          </p>
        )}
      </div>
      {!showAll && filtered.length > visible.length && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-slate-100 px-6 py-3 font-extrabold text-navy-700 transition hover:bg-slate-200"
        >
          Tampilkan semua {filtered.length} kalimat
        </button>
      )}
    </div>
  );
}

// ─── Tampilan sesi ───────────────────────────────────────────────────────────

function SessionView({
  item,
  position,
  total,
  onGrade,
  onNext,
  onQuit,
}: {
  item: SessionItem;
  position: number;
  total: number;
  onGrade: (grade: Grade) => void;
  onNext: () => void;
  onQuit: () => void;
}) {
  const s = item.sentence;
  const [flipped, setFlipped] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const [graded, setGraded] = useState(false);
  const [built, setBuilt] = useState<number[]>([]);

  const choices = useMemo(() => {
    if (item.phase !== "quiz") return [];
    if (item.mode === "listen") return meaningChoices(s);
    if (item.mode === "conversation") return replyChoices(s);
    if (item.mode === "cloze") return clozeChoices(s, clozeTarget(s).answer);
    return [];
  }, [item, s]);
  const cloze = useMemo(() => clozeTarget(s), [s]);
  const orderTokens = useMemo(() => s.en.replace(/[.!?]+$/, "").split(/\s+/), [s]);
  const shuffledTokens = useMemo(
    () => shuffle(orderTokens.map((word, i) => ({ word, i }))),
    [orderTokens]
  );

  useEffect(() => {
    if (item.phase === "quiz" && item.mode === "listen") {
      speak(s.en, loadSpeechSettings());
    }
  }, [item, s]);

  const correctChoice =
    item.mode === "listen" ? s.idn : item.mode === "conversation" ? s.replyEn : cloze.answer;

  function answerObjective(correct: boolean) {
    if (feedback !== null) return;
    setFeedback(correct);
    if (!correct) {
      onGrade("again");
      setGraded(true);
    }
  }

  function grade(gradeValue: Grade) {
    if (graded) return;
    onGrade(gradeValue);
    setGraded(true);
  }

  const kindLabel =
    item.kind === "review" ? "🔁 Ulangan" : item.kind === "new" ? "✨ Kalimat baru" : "🎲 Latihan bebas";

  return (
    <div className="em-session mx-auto w-full max-w-2xl">
      <div className="flex items-center justify-between gap-3">
        <span className="truncate rounded-full bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-600">
          {kindLabel} · {s.themeName}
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
          <p className="text-center font-bold text-slate-500">
            {item.retry > 0 ? "Ayo ingat lagi kalimat ini 👇" : "Kalimat baru! Baca, dengarkan, lalu ketuk untuk arti 👇"}
          </p>
          <SentenceCard s={s} flipped={flipped} onFlip={() => setFlipped(!flipped)} />
          <div className="mt-4 flex items-center justify-center gap-3">
            <AudioButton text={s.en} label="Dengarkan kalimat" />
            {s.replyEn && <AudioButton text={s.replyEn} label="Dengarkan jawaban" />}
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
          <p className="text-center text-xs font-extrabold uppercase tracking-wide text-brand">
            {MODE_LABEL[item.mode]} · {s.type} · {s.level}
          </p>

          {item.mode === "flashcard" && (
            <>
              <p className="mt-3 text-center font-bold text-slate-500">
                Apa arti kalimat ini? Tebak dulu, lalu ketuk kartu.
              </p>
              <SentenceCard s={s} flipped={flipped} onFlip={() => setFlipped(!flipped)} />
              <div className="mt-4 flex justify-center">
                <AudioButton text={s.en} label="Dengarkan" />
              </div>
              {flipped && feedback === null && (
                <GradeRow onGrade={(g) => { setFeedback(g !== "again"); grade(g); }} />
              )}
            </>
          )}

          {item.mode === "listen" && (
            <>
              <p className="mt-3 text-center font-bold text-slate-500">
                Dengarkan kalimatnya, lalu pilih artinya 🎧
              </p>
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => speak(s.en, loadSpeechSettings())}
                  className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl bg-navy-700 px-6 py-3 text-base font-extrabold text-white transition hover:bg-navy-600"
                >
                  <Volume2 className="h-6 w-6" /> Putar suara
                </button>
              </div>
            </>
          )}

          {item.mode === "conversation" && (
            <>
              <p className="mt-3 text-center font-bold text-slate-500">
                Seseorang berkata begini. Jawaban yang paling tepat?
              </p>
              <div className="mx-auto mt-4 max-w-md rounded-3xl rounded-bl-md bg-brand-light px-5 py-4 text-center">
                <p className="text-xl font-extrabold text-navy-700 sm:text-2xl">{s.en}</p>
                <p className="mt-1 text-sm text-slate-500">{s.idn}</p>
              </div>
              <div className="mt-3 flex justify-center">
                <AudioButton text={s.en} label="Dengarkan" />
              </div>
            </>
          )}

          {item.mode === "cloze" && (
            <>
              <p className="mt-3 text-center font-bold text-slate-500">
                Kata apa yang hilang? <span className="text-slate-400">({s.idn})</span>
              </p>
              <p className="mt-4 text-center text-xl font-extrabold leading-relaxed text-navy-700 sm:text-2xl">
                {cloze.blanked}
              </p>
            </>
          )}

          {(item.mode === "listen" || item.mode === "conversation" || item.mode === "cloze") && (
            <div className="mt-5 grid gap-2.5">
              {choices.map((choice) => {
                const isCorrect = choice === correctChoice;
                const isPicked = picked === choice;
                return (
                  <button
                    key={choice}
                    type="button"
                    disabled={feedback !== null}
                    onClick={() => {
                      setPicked(choice);
                      answerObjective(isCorrect);
                    }}
                    className={cx(
                      "min-h-[52px] rounded-2xl border-2 px-4 py-3 text-left text-base font-extrabold transition",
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

          {item.mode === "order" && (
            <>
              <p className="mt-3 text-center font-bold text-slate-500">
                Susun kata menjadi kalimat yang benar 🧩
              </p>
              <p className="mt-1 text-center text-sm text-slate-400">Artinya: {s.idn}</p>
              <div className="mt-4 flex min-h-[60px] flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-3">
                {built.length === 0 && (
                  <span className="text-sm font-semibold text-slate-400">Ketuk kata di bawah secara berurutan…</span>
                )}
                {built.map((tokenIndex, pos) => (
                  <button
                    key={`${tokenIndex}-${pos}`}
                    type="button"
                    disabled={feedback !== null}
                    onClick={() => setBuilt(built.filter((_, i) => i !== pos))}
                    className="min-h-[44px] rounded-xl bg-brand px-3.5 py-2 font-extrabold text-white"
                  >
                    {orderTokens[tokenIndex]}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {shuffledTokens
                  .filter((t) => !built.includes(t.i))
                  .map((t) => (
                    <button
                      key={t.i}
                      type="button"
                      disabled={feedback !== null}
                      onClick={() => setBuilt([...built, t.i])}
                      className="min-h-[44px] rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2 font-extrabold text-navy-700 transition hover:border-brand"
                    >
                      {t.word}
                    </button>
                  ))}
              </div>
              {feedback === null && (
                <button
                  type="button"
                  disabled={built.length !== orderTokens.length}
                  onClick={() =>
                    answerObjective(built.map((i) => orderTokens[i]).join(" ") === orderTokens.join(" "))
                  }
                  className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-brand px-6 py-3 text-base font-extrabold text-white transition hover:bg-brand-dark disabled:opacity-40"
                >
                  Cek susunan
                </button>
              )}
            </>
          )}

          {feedback !== null && item.mode !== "flashcard" && (
            <div
              className={cx(
                "mt-5 rounded-2xl p-4 text-center",
                feedback ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
              )}
              role="status"
            >
              <p className="flex items-center justify-center gap-2 text-lg font-extrabold">
                {feedback ? <CheckCircle2 className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
                {feedback ? "Betul! 🎉" : "Belum tepat, tidak apa-apa 💪"}
              </p>
              <p className="mt-1.5 text-sm font-semibold">
                “{s.en}” = {s.idn}
                {s.replyEn ? (
                  <>
                    <br />💬 {s.replyEn} <span className="opacity-70">({s.replyIdn})</span>
                  </>
                ) : null}
              </p>
              <div className="mt-3 flex justify-center">
                <AudioButton text={s.en} label="Dengarkan kalimat" size="sm" />
              </div>
              {feedback && !graded ? (
                <GradeRow onGrade={grade} hideAgain />
              ) : (
                <button
                  type="button"
                  onClick={onNext}
                  className="mt-3 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-navy-700 px-6 py-2.5 font-extrabold text-white transition hover:bg-navy-600"
                >
                  Lanjut <ArrowRight className="h-5 w-5" />
                </button>
              )}
            </div>
          )}

          {item.mode === "flashcard" && graded && (
            <button
              type="button"
              onClick={onNext}
              className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-navy-700 px-6 py-3 text-base font-extrabold text-white transition hover:bg-navy-600"
            >
              Lanjut <ArrowRight className="h-5 w-5" />
            </button>
          )}
        </div>
      )}
      </div>
    </div>
  );
}

function SentenceCard({
  s,
  flipped,
  onFlip,
}: {
  s: DailySentence;
  flipped: boolean;
  onFlip: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onFlip}
      className={cx(
        "em-session-card mt-3 flex min-h-[200px] w-full flex-col items-center justify-center rounded-3xl border-2 p-5 text-center shadow-card transition",
        flipped ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-white"
      )}
      aria-label={flipped ? "Kartu arti, ketuk untuk membalik" : "Kartu kalimat, ketuk untuk membalik"}
    >
      {!flipped ? (
        <>
          <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-extrabold text-brand-dark">
            {s.type} · {s.level} · {s.themeName}
          </span>
          <span className="em-session-big mt-4 text-2xl font-extrabold leading-snug text-navy-700 sm:text-3xl">{s.en}</span>
          <span className="mt-3 text-sm font-semibold text-slate-400">Ketuk untuk melihat arti</span>
        </>
      ) : (
        <>
          <span className="text-xl font-extrabold leading-snug text-emerald-700 sm:text-2xl">{s.idn}</span>
          <span className="mt-2 text-base font-semibold text-navy-700">“{s.en}”</span>
          {s.replyEn && (
            <span className="mt-3 rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-600">
              💬 {s.replyEn} <span className="text-slate-400">— {s.replyIdn}</span>
            </span>
          )}
          <span className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">{s.context}</span>
        </>
      )}
    </button>
  );
}

function GradeRow({
  onGrade,
  hideAgain = false,
}: {
  onGrade: (grade: Grade) => void;
  hideAgain?: boolean;
}) {
  const grades: { value: Grade; label: string; hint: string; cls: string }[] = [
    { value: "again", label: "Lagi", hint: "belum hafal", cls: "bg-rose-500 hover:bg-rose-600" },
    { value: "hard", label: "Sulit", hint: "hampir lupa", cls: "bg-amber-500 hover:bg-amber-600" },
    { value: "good", label: "Bagus", hint: "ingat", cls: "bg-emerald-500 hover:bg-emerald-600" },
    { value: "easy", label: "Mudah", hint: "sangat hafal", cls: "bg-brand hover:bg-brand-dark" },
  ];
  return (
    <div className="mt-4">
      <p className="text-center text-sm font-bold text-slate-500">Seberapa hafal kamu?</p>
      <div className={cx("mt-2 grid gap-2", hideAgain ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4")}>
        {grades
          .filter((g) => !hideAgain || g.value !== "again")
          .map((g) => (
            <button
              key={g.value}
              type="button"
              onClick={() => onGrade(g.value)}
              className={cx(
                "min-h-[52px] rounded-2xl px-3 py-2 font-extrabold text-white transition",
                g.cls
              )}
            >
              {g.label}
              <span className="block text-[11px] font-semibold text-white/85">{g.hint}</span>
            </button>
          ))}
      </div>
    </div>
  );
}
