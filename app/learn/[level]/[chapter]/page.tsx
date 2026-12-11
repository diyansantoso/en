"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronDown, Clock, ListChecks,
  Lock, MessageSquare, Mic, PenLine, Play, Square, Target, Volume2, XCircle,
} from "lucide-react";
import { getChapter } from "../../../../data/chapters";
import { getChapterMeta, getLevel } from "../../../../data/curriculum";
import { useProgress } from "../../../../lib/progress";
import { loadSettings } from "../../../../lib/settings";
import { isChapterUnlocked } from "../../../../lib/locking";
import { loadCustomVocab, useEffectiveChapters } from "../../../../lib/adminOverrides";
import { loadSpeechSettings, speak, stopSpeaking } from "../../../../lib/speech";
import { answersMatch, cx, normalizeAnswer } from "../../../../lib/utils";
import { AudioButton } from "../../../../components/AudioButton";
import { SpeechSettingsBar } from "../../../../components/SpeechSettingsBar";
import { Badge, Card, CardBody, CardHeader, EmptyState } from "../../../../components/ui";
import type { PracticeItem, QuizQuestion, VocabItem } from "../../../../lib/types";

/** Latihan inline (F) — jawaban diperiksa langsung dengan pembahasan. */
function InlinePractice({ item, index }: { item: PracticeItem; index: number }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [chips, setChips] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const correct =
    item.type === "mcq"
      ? picked !== null && answersMatch(picked, item.answer)
      : item.type === "arrange"
        ? checked && normalizeAnswer(chips.join(" ")) === normalizeAnswer(item.answer)
        : checked && answersMatch(input, item.answer);
  const answered = item.type === "mcq" ? picked !== null : checked;

  function check() {
    if (item.type === "arrange" && chips.length === 0) return;
    if (item.type !== "arrange" && !input.trim()) return;
    setChecked(true);
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm font-semibold text-navy-700">
        {index + 1}. {item.instruction}
      </p>
      <p className="mt-1 text-sm text-slate-600">{item.question}</p>

      {item.type === "mcq" && (
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {(item.options || []).map((opt) => {
            const isAnswer = answersMatch(opt, item.answer);
            const isPicked = picked === opt;
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => setPicked(opt)}
                className={cx(
                  "rounded-lg border px-3 py-2 text-left text-sm font-medium transition",
                  answered
                    ? isAnswer
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                      : isPicked
                        ? "border-red-400 bg-red-50 text-red-700"
                        : "border-slate-200 text-slate-400"
                    : "border-slate-300 hover:border-brand hover:bg-brand-light"
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {item.type === "arrange" && (
        <div className="mt-3">
          <div className="min-h-[2.75rem] rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-2">
            {chips.length === 0 ? (
              <p className="text-xs text-slate-400">Tap kata untuk menyusun…</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {chips.map((w, i) => (
                  <button
                    key={`${w}-${i}`}
                    type="button"
                    disabled={answered}
                    onClick={() => setChips(chips.filter((_, j) => j !== i))}
                    className="rounded-md bg-navy-700 px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    {w}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {item.question.split(" / ").map((w, i) => {
              const used = chips.filter((x) => x === w).length >= item.question.split(" / ").filter((x) => x === w).length;
              return (
                <button
                  key={`${w}-${i}`}
                  type="button"
                  disabled={answered || used}
                  onClick={() => setChips([...chips, w])}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium hover:border-brand disabled:opacity-30"
                >
                  {w}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={check}
            disabled={answered || chips.length === 0}
            className="mt-3 rounded-lg bg-brand px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
          >
            Periksa
          </button>
        </div>
      )}

      {(item.type === "fill" || item.type === "error" || item.type === "translate") && (
        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={input}
            disabled={answered}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && check()}
            placeholder="Tulis jawabanmu…"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand disabled:bg-slate-50"
          />
          <button
            type="button"
            onClick={check}
            disabled={answered || !input.trim()}
            className="rounded-lg bg-brand px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
          >
            Periksa
          </button>
        </div>
      )}

      {answered && (
        <div className={cx("mt-3 rounded-lg p-3 text-sm", correct ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800")}>
          <p className="flex items-center gap-1.5 font-bold">
            {correct ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            {correct ? "Benar!" : "Belum tepat."}
            {!correct && (
              <span className="font-normal">
                Jawaban benar: <strong>{item.answer}</strong>
              </span>
            )}
          </p>
          <p className="mt-1">
            <span className="font-semibold">Penjelasan:</span> {item.explanation}
          </p>
        </div>
      )}
    </div>
  );
}

/** Soal inline untuk reading/listening (pilihan ganda + benar/salah). */
function InlineQuestion({ q, index }: { q: QuizQuestion; index: number }) {
  const [picked, setPicked] = useState<string | null>(null);
  const answered = picked !== null;
  const correct = answered && answersMatch(picked, q.answer);
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm font-semibold text-navy-700">
        {index + 1}. {q.question}
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {(q.options || []).map((opt) => {
          const isAnswer = answersMatch(opt, q.answer);
          const isPicked = picked === opt;
          return (
            <button
              key={opt}
              type="button"
              disabled={answered}
              onClick={() => setPicked(opt)}
              className={cx(
                "rounded-lg border px-3 py-2 text-left text-sm font-medium transition",
                answered
                  ? isAnswer
                    ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                    : isPicked
                      ? "border-red-400 bg-red-50 text-red-700"
                      : "border-slate-200 text-slate-400"
                  : "border-slate-300 hover:border-brand hover:bg-brand-light"
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <p className={cx("mt-3 rounded-lg p-3 text-sm", correct ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800")}>
          <strong>{correct ? "Benar! " : "Belum tepat. "}</strong>
          {!correct && <>Jawaban benar: <strong>{q.answer}</strong>. </>}
          {q.explanation}
        </p>
      )}
    </div>
  );
}

function SectionHeading({ icon: Icon, title, subtitle }: { icon: React.ElementType; title: string; subtitle?: string }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h2 className="text-lg font-bold text-navy-700">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
      </div>
    </div>
  );
}

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const levelCode = String(params.level || "").toUpperCase();
  const chapterId = String(params.chapter || "").toLowerCase();
  const chapter = getChapter(chapterId);
  const meta = getChapterMeta(chapterId);
  const level = getLevel(levelCode);
  const { state } = useProgress();
  const [settings] = useState(loadSettings);
  const effectiveChapters = useEffectiveChapters(levelCode);
  const [customVocab, setCustomVocab] = useState<VocabItem[]>([]);
  const [showListeningText, setShowListeningText] = useState(false);
  const [writing, setWriting] = useState("");
  const [writingSaved, setWritingSaved] = useState(false);
  const [dialoguePlaying, setDialoguePlaying] = useState(false);
  const dialogueStop = useRef(false);

  const siblings = useMemo(() => effectiveChapters, [effectiveChapters]);
  const currentIndex = siblings.findIndex((m) => m.id === chapterId);
  const prevMeta = currentIndex > 0 ? siblings[currentIndex - 1] : null;
  const nextMeta = currentIndex >= 0 && currentIndex + 1 < siblings.length ? siblings[currentIndex + 1] : null;
  const unlocked = chapter && meta ? isChapterUnlocked(levelCode, meta.number, state, settings, effectiveChapters) : false;
  const done = chapter ? Boolean(state.completedChapters[chapter.id]) : false;
  const best = chapter ? state.completedChapters[chapter.id]?.bestScore : undefined;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`em-writing-${chapterId}`);
      if (saved) setWriting(saved);
    } catch {
      /* abaikan */
    }
    setCustomVocab(loadCustomVocab().filter((v) => v.chapterId === chapterId).map((v) => v.item));
    return () => stopSpeaking();
  }, [chapterId]);

  function saveWriting() {
    try {
      window.localStorage.setItem(`em-writing-${chapterId}`, writing);
      setWritingSaved(true);
      setTimeout(() => setWritingSaved(false), 2500);
    } catch {
      /* abaikan */
    }
  }

  function playDialogue() {
    if (!chapter) return;
    if (dialoguePlaying) {
      dialogueStop.current = true;
      stopSpeaking();
      setDialoguePlaying(false);
      return;
    }
    dialogueStop.current = false;
    setDialoguePlaying(true);
    const lines = chapter.dialogue.map((l) => l.text);
    let i = 0;
    const nextLine = () => {
      if (dialogueStop.current || i >= lines.length) {
        setDialoguePlaying(false);
        return;
      }
      const text = lines[i];
      i++;
      speak(text, loadSpeechSettings(), nextLine);
    };
    nextLine();
  }

  if (!chapter || !meta || !level) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState
          title="Bab tidak ditemukan"
          description="Bab ini belum diterbitkan atau tautannya salah."
          action={
            <Link href="/levels" className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white">
              Kembali ke Level
            </Link>
          }
        />
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState
          title="Bab ini masih terkunci"
          description="Selesaikan bab dan kuis sebelumnya dengan nilai minimal 80% untuk membuka bab ini."
          action={
            <Link href={`/levels/${levelCode}`} className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white">
              Kembali ke Level {levelCode}
            </Link>
          }
        />
      </div>
    );
  }

  const wordCount = writing.trim() ? writing.trim().split(/\s+/).length : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <button
        type="button"
        onClick={() => router.push(`/levels/${levelCode}`)}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy-700"
      >
        <ArrowLeft className="h-4 w-4" /> Level {levelCode} — {level.name}
      </button>

      <div className="rounded-2xl bg-navy-700 p-6 text-white shadow-card sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge color="#ffffff" className="!bg-white/20 !text-white">Level {levelCode}</Badge>
          <Badge color="#ffffff" className="!bg-white/20 !text-white">Bab {meta.number} dari 20</Badge>
          {done && <Badge color="#34d399" className="!bg-emerald-400/20 !text-emerald-200">Selesai · Nilai {best}%</Badge>}
        </div>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{chapter.title}</h1>
        <p className="mt-1 text-white/80">{chapter.titleId}</p>
        <p className="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/70">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> ~{chapter.estimatedMinutes} menit</span>
          <span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4" /> {chapter.vocabulary.length + customVocab.length} kosakata · {chapter.quiz.length} soal kuis</span>
        </p>
      </div>

      <div className="mt-5">
        <SpeechSettingsBar />
      </div>

      {/* A. Learning Objectives */}
      <section className="mt-8">
        <SectionHeading icon={Target} title="A. Tujuan Pembelajaran" subtitle="Apa yang akan kamu kuasai setelah bab ini" />
        <Card>
          <CardBody className="space-y-3">
            <ul className="space-y-2">
              {chapter.objectives.map((o, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {o}
                </li>
              ))}
            </ul>
            <div>
              <p className="text-sm font-bold text-navy-700">Kompetensi yang dikuasai:</p>
              <ul className="mt-1 space-y-1">
                {chapter.competencies.map((c, i) => (
                  <li key={i} className="text-sm text-slate-600">• {c}</li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-slate-500">Estimasi waktu belajar: <strong className="text-navy-700">~{chapter.estimatedMinutes} menit</strong></p>
          </CardBody>
        </Card>
      </section>

      {/* B. Introduction */}
      <section className="mt-8">
        <SectionHeading icon={BookOpen} title="B. Pengantar" subtitle="Penjelasan dalam Bahasa Indonesia dan Bahasa Inggris" />
        <Card>
          <CardBody className="space-y-3">
            <p className="text-sm leading-relaxed text-slate-700">{chapter.introductionId}</p>
            <p className="rounded-xl bg-slate-50 p-4 text-sm italic leading-relaxed text-slate-600">{chapter.introductionEn}</p>
            <p className="text-sm text-slate-600">
              <strong className="text-navy-700">Kapan dipakai:</strong> {chapter.whenToUse}
            </p>
          </CardBody>
        </Card>
      </section>

      {/* C. Learning Materials */}
      <section className="mt-8">
        <SectionHeading icon={ListChecks} title="C. Materi Pembelajaran" subtitle="Teori lengkap, rumus, aturan, dan kesalahan umum" />
        <div className="space-y-4">
          {chapter.theory.map((t, i) => (
            <Card key={i}>
              <CardHeader title={t.heading} />
              <CardBody className="space-y-3">
                <p className="text-sm leading-relaxed text-slate-700">{t.content}</p>
                {t.formula && (
                  <p className="rounded-xl bg-brand-light px-4 py-3 text-sm font-bold text-brand-dark">{t.formula}</p>
                )}
                {t.bullets && (
                  <ul className="space-y-1.5">
                    {t.bullets.map((b, j) => (
                      <li key={j} className="text-sm text-slate-600">• {b}</li>
                    ))}
                  </ul>
                )}
              </CardBody>
            </Card>
          ))}
          <Card>
            <CardHeader title="Kesalahan Umum — Benar vs Salah" subtitle="Perhatikan perbedaannya" />
            <CardBody className="space-y-3">
              {chapter.commonMistakes.map((m, i) => (
                <div key={i} className="rounded-xl border border-slate-200 p-4 text-sm">
                  <p className="text-red-600"><span className="font-bold">✗ Salah:</span> {m.wrong}</p>
                  <p className="mt-1 text-emerald-700"><span className="font-bold">✓ Benar:</span> {m.correct}</p>
                  <p className="mt-1 text-slate-500">{m.note}</p>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </section>

      {/* D. Vocabulary */}
      <section className="mt-8">
        <SectionHeading icon={Volume2} title="D. Kosakata" subtitle={`${chapter.vocabulary.length + customVocab.length} kosakata baru — tap tombol audio untuk mendengar pelafalannya`} />
        <Card>
          <CardBody className="p-0">
            <div className="divide-y divide-slate-100">
              {[...chapter.vocabulary, ...customVocab].map((v) => (
                <div key={v.word} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                  <div className="min-w-0">
                    <p className="font-bold text-navy-700">
                      {v.word} <span className="ml-1 font-normal text-slate-400">{v.phonetic}</span>
                    </p>
                    <p className="text-sm text-slate-500">{v.translation}</p>
                    <p className="mt-0.5 text-sm italic text-slate-600">“{v.example}” <span className="not-italic text-slate-400">— {v.exampleTranslation}</span></p>
                  </div>
                  <AudioButton text={v.word} size="sm" />
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
        <Link href="/vocabulary" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
          Latih kosakata ini dengan flashcard →
        </Link>
      </section>

      {/* E. Examples and Conversations */}
      <section className="mt-8">
        <SectionHeading icon={MessageSquare} title="E. Contoh & Percakapan" subtitle="Kalimat sehari-hari dan dialog dua orang" />
        <Card>
          <CardBody className="space-y-2">
            {chapter.examples.map((ex, i) => (
              <div key={i} className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3">
                <p className="text-sm text-slate-700">
                  <strong className="text-navy-700">{ex.en}</strong>
                  <span className="block text-slate-500">{ex.id}</span>
                </p>
                <AudioButton text={ex.en} size="sm" className="shrink-0" />
              </div>
            ))}
          </CardBody>
        </Card>

        <Card className="mt-4">
          <CardHeader
            title={`Dialog: ${chapter.dialogueTitle}`}
            subtitle="Dengarkan, lalu tirukan setiap barisnya"
            action={
              <button
                type="button"
                onClick={playDialogue}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-brand-dark"
              >
                {dialoguePlaying ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {dialoguePlaying ? "Berhenti" : "Putar Dialog"}
              </button>
            }
          />
          <CardBody className="space-y-2">
            {chapter.dialogue.map((line, i) => (
              <div key={i} className={cx("flex items-start justify-between gap-3 rounded-xl px-4 py-3", i % 2 === 0 ? "bg-brand-light/60" : "bg-slate-50")}>
                <p className="text-sm text-slate-700">
                  <strong className="text-navy-700">{line.speaker}:</strong> {line.text}
                  <span className="block text-slate-500">{line.translation}</span>
                </p>
                <AudioButton text={line.text} size="sm" className="shrink-0" />
              </div>
            ))}
          </CardBody>
        </Card>
      </section>

      {/* F. Practice */}
      <section className="mt-8">
        <SectionHeading icon={PenLine} title="F. Latihan" subtitle="Kerjakan langsung — jawaban diperiksa seketika dengan pembahasan" />
        <div className="space-y-3">
          {chapter.practice.map((p, i) => (
            <InlinePractice key={i} item={p} index={i} />
          ))}
        </div>
      </section>

      {/* G. Summary */}
      <section className="mt-8">
        <SectionHeading icon={CheckCircle2} title="G. Ringkasan Pelajaran" />
        <Card>
          <CardBody className="space-y-4">
            <ul className="space-y-2">
              {chapter.summary.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {s}
                </li>
              ))}
            </ul>
            <div>
              <p className="text-sm font-bold text-navy-700">Kosakata penting:</p>
              <p className="mt-1 flex flex-wrap gap-1.5">
                {chapter.keyVocabulary.map((w) => (
                  <span key={w} className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand-dark">{w}</span>
                ))}
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-navy-700">Grammar points:</p>
              <ul className="mt-1 space-y-1">
                {chapter.grammarPoints.map((g, i) => (
                  <li key={i} className="text-sm text-slate-600">• {g}</li>
                ))}
              </ul>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Reading */}
      <section className="mt-8">
        <SectionHeading icon={BookOpen} title="Reading Practice" subtitle="Baca teksnya, lalu jawab pertanyaannya" />
        <Card>
          <CardBody>
            <p className="text-sm leading-relaxed text-slate-700">{chapter.readingPassage}</p>
          </CardBody>
        </Card>
        <div className="mt-3 space-y-3">
          {chapter.readingQuestions.map((q, i) => (
            <InlineQuestion key={i} q={q} index={i} />
          ))}
        </div>
      </section>

      {/* Listening */}
      <section className="mt-8">
        <SectionHeading icon={Volume2} title="Listening Practice" subtitle="Dengarkan audionya, lalu jawab tanpa melihat teks" />
        <Card>
          <CardBody className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <AudioButton text={chapter.listeningText} label="Putar Audio" />
              <button
                type="button"
                onClick={() => setShowListeningText(!showListeningText)}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3.5 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                <ChevronDown className={cx("h-4 w-4 transition", showListeningText && "rotate-180")} />
                {showListeningText ? "Sembunyikan Teks" : "Lihat Teks (setelah menjawab)"}
              </button>
            </div>
            {showListeningText && (
              <p className="rounded-xl bg-slate-50 p-4 text-sm italic leading-relaxed text-slate-600">{chapter.listeningText}</p>
            )}
          </CardBody>
        </Card>
        <div className="mt-3 space-y-3">
          {chapter.listeningQuestions.map((q, i) => (
            <InlineQuestion key={i} q={q} index={i} />
          ))}
        </div>
      </section>

      {/* Writing */}
      <section className="mt-8">
        <SectionHeading icon={PenLine} title="Writing Practice" subtitle="Tulis jawabanmu — tersimpan di browser ini" />
        <Card>
          <CardBody>
            <p className="text-sm text-slate-700">{chapter.writingTask}</p>
            <textarea
              value={writing}
              onChange={(e) => setWriting(e.target.value)}
              rows={5}
              placeholder="Tulis di sini dalam Bahasa Inggris…"
              className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-slate-400">{wordCount} kata</span>
              <button
                type="button"
                onClick={saveWriting}
                className="rounded-xl bg-navy-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-navy-600"
              >
                {writingSaved ? "Tersimpan ✓" : "Simpan Tulisan"}
              </button>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Speaking */}
      <section className="mt-8">
        <SectionHeading icon={Mic} title="Speaking Practice" subtitle="Latih pelafalanmu" />
        <Card>
          <CardBody>
            <p className="text-sm text-slate-600">
              Pilih satu kalimat dari bab ini, ucapkan dengan lantang, dan rekam suaramu di halaman Speaking.
              Kamu bisa membandingkan rekamanmu dengan audio contoh di atas.
            </p>
            <Link
              href="/speaking"
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              <Mic className="h-4 w-4" /> Buka Latihan Speaking
            </Link>
          </CardBody>
        </Card>
      </section>

      {/* H. Quiz CTA + navigasi bab */}
      <section className="mt-10">
        <div className="rounded-2xl bg-navy-700 p-6 text-center text-white shadow-card sm:p-8">
          <h2 className="text-xl font-extrabold">H. Kuis Akhir Bab</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-white/80">
            {chapter.quiz.length} soal: pilihan ganda, benar/salah, melengkapi, dan menyusun kalimat.
            Nilai minimal lulus {loadSettings().passingGrade}% untuk membuka bab berikutnya.
            {done ? ` Nilai terbaikmu sejauh ini: ${best}%.` : ""}
          </p>
          <Link
            href={`/quiz/${levelCode}/${chapter.id}`}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            {done ? "Kerjakan Lagi Kuis Bab Ini" : "Kerjakan Kuis Bab Ini"} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          {prevMeta ? (
            <Link
              href={`/learn/${levelCode}/${prevMeta.id}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <ArrowLeft className="h-4 w-4" /> Bab {prevMeta.number}: {prevMeta.title}
            </Link>
          ) : (
            <span />
          )}
          {nextMeta && !nextMeta.comingSoon ? (
            <Link
              href={`/learn/${levelCode}/${nextMeta.id}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Bab {nextMeta.number}: {nextMeta.title} <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href={`/levels/${levelCode}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600"
            >
              Kembali ke Level {levelCode}
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
