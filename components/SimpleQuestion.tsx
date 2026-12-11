"use client";

import { useState } from "react";
import { answersMatch, cx } from "../lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";
import type { QuizQuestion } from "../lib/types";

/** Soal pilihan ganda sederhana dengan umpan balik langsung (untuk listening/reading). */
export function SimpleQuestion({ q, index }: { q: QuizQuestion; index: number }) {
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
        <p className={cx("mt-3 flex items-start gap-1.5 rounded-lg p-3 text-sm", correct ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800")}>
          {correct ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0" />}
          <span>
            <strong>{correct ? "Benar! " : "Belum tepat. "}</strong>
            {!correct && <>Jawaban benar: <strong>{q.answer}</strong>. </>}
            {q.explanation}
          </span>
        </p>
      )}
    </div>
  );
}
