"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, XCircle, Clock, RotateCcw, ArrowRight, Award, BookOpen } from "lucide-react";
import { shuffle, answersMatch, normalizeAnswer } from "../lib/utils";
import { useFocusSession } from "../lib/focusSession";
import type { QuizQuestion } from "../lib/types";

export interface QuizResult {
  score: number; // 0–100
  correct: number;
  total: number;
  passed: boolean;
  answers: { question: QuizQuestion; userAnswer: string; correct: boolean }[];
}

interface PreparedQuestion {
  question: QuizQuestion;
  options?: string[];
  arrangeWords?: string[];
}

function prepare(q: QuizQuestion): PreparedQuestion {
  if (q.type === "mcq" || q.type === "truefalse") {
    return { question: q, options: shuffle(q.options || []) };
  }
  if (q.type === "arrange") {
    return { question: q, arrangeWords: shuffle(q.answer.split(" ")) };
  }
  return { question: q };
}

export function QuizRunner({
  questions,
  title,
  subtitle,
  timeLimitSeconds,
  passingGrade = 80,
  onFinish,
  finishLabel = "Lihat Hasil",
}: {
  questions: QuizQuestion[];
  title: string;
  subtitle?: string;
  timeLimitSeconds?: number;
  passingGrade?: number;
  onFinish: (result: QuizResult) => void;
  finishLabel?: string;
}) {
  const prepared = useMemo(() => shuffle(questions.map(prepare)), [questions]);
  const total = prepared.length;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { userAnswer: string; correct: boolean }>>({});
  const [fillValue, setFillValue] = useState("");
  const [arrangePicked, setArrangePicked] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState<number | null>(timeLimitSeconds ?? null);
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const finishedRef = useRef(false);

  const current = prepared[index];
  const answered = answers[index] !== undefined;

  // Timer ujian.
  useEffect(() => {
    if (timeLeft === null || finished) return;
    if (timeLeft <= 0) {
      finishQuiz();
      return;
    }
    const t = setTimeout(() => setTimeLeft((v) => (v === null ? null : v - 1)), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, finished]);

  function recordAnswer(userAnswer: string, correct: boolean) {
    setAnswers((prev) => ({ ...prev, [index]: { userAnswer, correct } }));
  }

  function handleOptionClick(option: string) {
    if (answered) return;
    recordAnswer(option, answersMatch(option, current.question.answer));
  }

  function handleFillCheck() {
    if (answered || !fillValue.trim()) return;
    recordAnswer(fillValue.trim(), answersMatch(fillValue, current.question.answer));
  }

  function handleArrangeCheck() {
    if (answered || arrangePicked.length === 0) return;
    const user = arrangePicked.join(" ");
    recordAnswer(user, normalizeAnswer(user) === normalizeAnswer(current.question.answer));
  }

  function next() {
    if (index + 1 < total) {
      setIndex(index + 1);
      setFillValue("");
      setArrangePicked([]);
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const list = prepared.map((p, i) => ({
      question: p.question,
      userAnswer: answers[i]?.userAnswer ?? "(tidak dijawab)",
      correct: answers[i]?.correct ?? false,
    }));
    const correct = list.filter((a) => a.correct).length;
    const score = total === 0 ? 0 : Math.round((correct / total) * 100);
    const res: QuizResult = { score, correct, total, passed: score >= passingGrade, answers: list };
    setResult(res);
    setFinished(true);
    onFinish(res);
  }

  function retake() {
    setAnswers({});
    setIndex(0);
    setFillValue("");
    setArrangePicked([]);
    setTimeLeft(timeLimitSeconds ?? null);
    setFinished(false);
    setResult(null);
    finishedRef.current = false;
  }

  const answeredCount = Object.keys(answers).length;
  useFocusSession(!finished);

  // ── Layar hasil ──────────────────────────────────────────────────────────
  if (finished && result) {
    return (
      <div className="animate-fade-up">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-card sm:p-8">
          <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${result.passed ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"}`}>
            {result.passed ? <Award className="h-8 w-8" /> : <BookOpen className="h-8 w-8" />}
          </div>
          <h3 className="mt-4 text-2xl font-bold text-navy-700">
            {result.passed ? "Selamat, kamu lulus!" : "Belum lulus — coba lagi!"}
          </h3>
          <p className="mt-1 text-slate-500">
            Skor kamu <strong className="text-navy-700">{result.score}%</strong> ({result.correct} dari {result.total} benar).
            Nilai minimal lulus: {passingGrade}%.
          </p>
          <div className="mx-auto mt-5 max-w-xs">
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
              <div className={`h-full rounded-full ${result.passed ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${result.score}%` }} />
            </div>
          </div>
          {!result.passed && (
            <p className="mx-auto mt-4 max-w-md text-sm text-slate-500">
              Pelajari lagi materi bab ini — terutama bagian yang jawabannya salah di bawah — lalu kerjakan ulang kuisnya.
            </p>
          )}
          <button
            type="button"
            onClick={retake}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600"
          >
            <RotateCcw className="h-4 w-4" /> Kerjakan Ulang
          </button>
        </div>

        <div className="mt-6 space-y-3">
          <h4 className="text-lg font-bold text-navy-700">Pembahasan Jawaban</h4>
          {result.answers.map((a, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
              <div className="flex items-start gap-2">
                {a.correct ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy-700">
                    {i + 1}. {a.question.question}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Jawaban kamu: <span className={a.correct ? "font-semibold text-emerald-600" : "font-semibold text-red-600"}>{a.userAnswer}</span>
                    {!a.correct && (
                      <>
                        {" "}· Jawaban benar: <span className="font-semibold text-emerald-600">{a.question.answer}</span>
                      </>
                    )}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    <span className="font-semibold text-navy-700">Penjelasan:</span> {a.question.explanation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── Layar soal ───────────────────────────────────────────────────────────
  const q = current.question;
  const mm = timeLeft !== null ? Math.floor(timeLeft / 60) : 0;
  const ss = timeLeft !== null ? timeLeft % 60 : 0;

  return (
    <div className="em-session animate-fade-up">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-base font-bold text-navy-700 sm:text-lg">{title}</h2>
          {subtitle && <p className="hidden text-sm text-slate-500 sm:block">{subtitle}</p>}
        </div>
        {timeLeft !== null && (
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold ${timeLeft < 300 ? "bg-red-100 text-red-700" : "bg-navy-700 text-white"}`}>
            <Clock className="h-4 w-4" /> {String(mm).padStart(2, "0")}:{String(ss).padStart(2, "0")}
          </span>
        )}
      </div>

      <div className="mb-4 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${(answeredCount / total) * 100}%` }} />
        </div>
        <span className="text-sm font-semibold text-slate-500">
          Soal {index + 1} dari {total} · {answeredCount} dijawab
        </span>
      </div>

      <div className="em-session-scroll em-session-card rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:p-6">
        {q.passage && (
          <div className="mb-4 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400">Bacaan</p>
            {q.passage}
          </div>
        )}
        <p className="text-base font-semibold leading-relaxed text-navy-700">{q.question}</p>

        {(q.type === "mcq" || q.type === "truefalse") && (
          <div className="mt-4 grid gap-2">
            {(current.options || []).map((opt) => {
              const isAnswer = answersMatch(opt, q.answer);
              const isPicked = answers[index]?.userAnswer === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleOptionClick(opt)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                    answered
                      ? isAnswer
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                        : isPicked
                          ? "border-red-400 bg-red-50 text-red-700"
                          : "border-slate-200 bg-white text-slate-400"
                      : "border-slate-300 bg-white text-slate-700 hover:border-brand hover:bg-brand-light"
                  }`}
                >
                  <span>{opt}</span>
                  {answered && isAnswer && <CheckCircle2 className="h-5 w-5 text-emerald-500" />}
                  {answered && isPicked && !isAnswer && <XCircle className="h-5 w-5 text-red-500" />}
                </button>
              );
            })}
          </div>
        )}

        {q.type === "fill" && (
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={fillValue}
              disabled={answered}
              onChange={(e) => setFillValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleFillCheck()}
              placeholder="Tulis jawabanmu di sini…"
              className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand disabled:bg-slate-50"
            />
            <button
              type="button"
              onClick={handleFillCheck}
              disabled={answered || !fillValue.trim()}
              className="rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              Periksa
            </button>
          </div>
        )}

        {q.type === "arrange" && (
          <div className="mt-4">
            <div className="min-h-[3.5rem] rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-3">
              {arrangePicked.length === 0 ? (
                <p className="text-sm text-slate-400">Tap kata-kata di bawah untuk menyusun kalimat…</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {arrangePicked.map((w, i) => (
                    <button
                      key={`${w}-${i}`}
                      type="button"
                      disabled={answered}
                      onClick={() => setArrangePicked(arrangePicked.filter((_, j) => j !== i))}
                      className="rounded-lg bg-navy-700 px-3 py-1.5 text-sm font-semibold text-white"
                    >
                      {w}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {(current.arrangeWords || []).map((w, i) => {
                const usedCount = arrangePicked.filter((x) => x === w).length;
                const totalCount = (current.arrangeWords || []).filter((x) => x === w).length;
                const used = usedCount >= totalCount;
                return (
                  <button
                    key={`${w}-${i}`}
                    type="button"
                    disabled={answered || used}
                    onClick={() => setArrangePicked([...arrangePicked, w])}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-brand disabled:opacity-30"
                  >
                    {w}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleArrangeCheck}
              disabled={answered || arrangePicked.length === 0}
              className="mt-4 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              Periksa
            </button>
          </div>
        )}

        {answered && (
          <div className={`mt-5 rounded-xl p-4 text-sm ${answers[index].correct ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>
            <p className="flex items-center gap-1.5 font-bold">
              {answers[index].correct ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
              {answers[index].correct ? "Benar!" : "Belum tepat."}
              {!answers[index].correct && (
                <span className="font-normal">Jawaban benar: <strong>{q.answer}</strong></span>
              )}
            </p>
            <p className="mt-1"><span className="font-semibold">Penjelasan:</span> {q.explanation}</p>
          </div>
        )}
      </div>

      <div className="em-session-actions mt-3 flex justify-end">
        <button
          type="button"
          onClick={next}
          disabled={!answered}
          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-navy-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-600 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
        >
          {index + 1 === total ? finishLabel : "Soal Berikutnya"} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
