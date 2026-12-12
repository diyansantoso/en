"use client";

// Pembelajaran interaktif jalur anak: kartu kosakata (ketuk untuk balik +
// dengarkan), dialog dwibahasa ber-audio, dan kuis pilihan ganda dengan skor.
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, MessagesSquare, PartyPopper, RotateCcw, Trophy, XCircle } from "lucide-react";
import type { KidTopic } from "../data/agePaths";
import { AudioButton } from "./AudioButton";
import { cx } from "../lib/utils";

export function KidsLearning({ topics, big = false }: { topics: KidTopic[]; big?: boolean }) {
  const [topicId, setTopicId] = useState(topics[0].id);
  const topic = topics.find((t) => t.id === topicId) ?? topics[0];

  return (
    <div>
      {/* Pemilih topik */}
      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Pilih topik">
        {topics.map((t) => {
          const active = t.id === topic.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTopicId(t.id)}
              className={cx(
                "inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 font-extrabold transition",
                big ? "px-5 py-2.5 text-lg" : "px-4 py-2 text-base",
                active ? "text-white shadow-card" : "bg-white text-navy-700 hover:-translate-y-0.5"
              )}
              style={active ? { backgroundColor: t.color, borderColor: t.color } : { borderColor: t.color }}
            >
              <span aria-hidden>{t.emoji}</span> {t.title}
            </button>
          );
        })}
      </div>

      <div key={topic.id} className="animate-fade-up">
        <div className="mt-6 rounded-3xl p-5 sm:p-6" style={{ backgroundColor: `${topic.color}14` }}>
          <h3 className={cx("font-extrabold text-navy-700", big ? "text-3xl" : "text-2xl")}>
            <span aria-hidden>{topic.emoji}</span> {topic.title}
            <span className="ml-2 font-bold" style={{ color: topic.color }}>{topic.titleEn}</span>
          </h3>
          <p className={cx("mt-1 text-slate-600", big ? "text-lg" : "text-base")}>{topic.intro}</p>

          {/* Kartu kosakata */}
          <p className="mt-5 flex items-center gap-2 font-extrabold text-navy-700">
            <BookOpen className="h-5 w-5" style={{ color: topic.color }} />
            Kartu Kata — ketuk kartu untuk melihat artinya, tekan tombol suara untuk mendengar
          </p>
          <div className={cx("mt-3 grid gap-3", big ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-2 md:grid-cols-4")}>
            {topic.words.map((w) => (
              <WordCard key={w.en} word={w} color={topic.color} big={big} />
            ))}
          </div>

          {/* Dialog */}
          <p className="mt-7 flex items-center gap-2 font-extrabold text-navy-700">
            <MessagesSquare className="h-5 w-5" style={{ color: topic.color }} />
            Ayo Berdialog — dengarkan lalu tirukan
          </p>
          <div className="mt-3 space-y-2.5">
            {topic.dialog.map((line, i) => (
              <div
                key={i}
                className={cx(
                  "max-w-[92%] rounded-3xl bg-white p-4 shadow-card sm:max-w-[80%]",
                  i % 2 === 1 && "ml-auto"
                )}
              >
                <p className="text-xs font-extrabold uppercase tracking-wide" style={{ color: topic.color }}>
                  {line.speaker}
                </p>
                <p className={cx("mt-1 font-bold text-navy-700", big ? "text-xl" : "text-lg")}>{line.en}</p>
                <p className="mt-0.5 text-sm text-slate-500">{line.id}</p>
                <AudioButton text={line.en} label="Dengarkan" size="sm" className="mt-2" />
              </div>
            ))}
          </div>

          {/* Kuis */}
          <KidQuiz topic={topic} big={big} />

          {topic.chapterId && (
            <Link
              href={`/learn/A1/${topic.chapterId}?versi=anak`}
              className="mt-6 flex items-center justify-between gap-3 rounded-3xl bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <span className="min-w-0">
                <span className="block text-xs font-extrabold uppercase tracking-wide" style={{ color: topic.color }}>
                  Lanjut belajar lebih dalam
                </span>
                <span className="mt-0.5 block truncate font-extrabold text-navy-700">{topic.chapterLabel}</span>
                <span className="text-sm text-slate-500">Versi anak: teori sederhana, kosakata, dialog, latihan, dan kuis seru.</span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0" style={{ color: topic.color }} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function WordCard({ word, color, big }: { word: KidTopic["words"][number]; color: string; big: boolean }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flex min-w-0 flex-col rounded-3xl border-2 bg-white p-4 text-center shadow-card" style={{ borderColor: `${color}55` }}>
      <button
        type="button"
        onClick={() => setFlipped(!flipped)}
        className="min-h-[44px] w-full"
        aria-label={flipped ? `Sembunyikan arti ${word.en}` : `Lihat arti ${word.en}`}
      >
        <span className={cx("block", big ? "text-5xl" : "text-4xl")} aria-hidden>{word.emoji}</span>
        <span className={cx("mt-2 block break-words font-extrabold text-navy-700", big ? "text-2xl" : "text-lg")}>
          {word.en}
        </span>
        {flipped ? (
          <span className="mt-1 block">
            <span className={cx("block font-bold", big ? "text-xl" : "text-base")} style={{ color }}>{word.id}</span>
            {word.example && (
              <span className="mt-1.5 block text-sm leading-snug text-slate-600">
                {word.example}
                <span className="block text-slate-400">{word.exampleId}</span>
              </span>
            )}
          </span>
        ) : (
          <span className="mt-1 block text-sm font-semibold text-slate-400">Ketuk untuk arti</span>
        )}
      </button>
      <div className="mt-3 flex justify-center">
        <AudioButton text={word.example ?? word.en} label="Dengarkan" size="sm" />
      </div>
    </div>
  );
}

function KidQuiz({ topic, big }: { topic: KidTopic; big: boolean }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const answered = Object.keys(answers).length;
  const score = useMemo(
    () => topic.quiz.filter((q, i) => answers[i] === q.answer).length,
    [answers, topic]
  );
  const finished = answered === topic.quiz.length;

  return (
    <div className="mt-7 rounded-3xl bg-white p-5 shadow-card sm:p-6">
      <p className="flex flex-wrap items-center gap-2 font-extrabold text-navy-700">
        <Trophy className="h-5 w-5 text-amber-500" />
        Kuis Seru: {topic.title}
        <span className="ml-auto rounded-full bg-amber-100 px-3 py-1 text-sm font-extrabold text-amber-700">
          Skor {score}/{topic.quiz.length}
        </span>
      </p>

      <div className="mt-4 space-y-5">
        {topic.quiz.map((q, qi) => {
          const picked = answers[qi];
          return (
            <fieldset key={qi}>
              <legend className={cx("font-bold text-navy-700", big ? "text-lg" : "text-base")}>
                {qi + 1}. {q.question}
              </legend>
              <div className={cx("mt-2 grid gap-2", big ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
                {q.options.map((opt, oi) => {
                  const isPicked = picked === oi;
                  const isRight = oi === q.answer;
                  const showState = picked !== undefined;
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={showState}
                      onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                      className={cx(
                        "flex min-h-[44px] items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-left font-bold transition",
                        big ? "text-lg" : "text-base",
                        !showState && "border-slate-200 bg-slate-50 text-navy-700 hover:border-slate-300 hover:bg-white",
                        showState && isRight && "border-emerald-500 bg-emerald-50 text-emerald-800",
                        showState && isPicked && !isRight && "border-red-400 bg-red-50 text-red-700",
                        showState && !isPicked && !isRight && "border-slate-200 bg-white text-slate-400"
                      )}
                    >
                      {showState && isRight && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />}
                      {showState && isPicked && !isRight && <XCircle className="h-5 w-5 shrink-0 text-red-500" />}
                      <span className="min-w-0 break-words">{opt}</span>
                    </button>
                  );
                })}
              </div>
              {picked !== undefined && (
                <p className={cx("mt-2 text-sm font-semibold", picked === q.answer ? "text-emerald-700" : "text-red-600")}>
                  {picked === q.answer ? "Betul! Hebat! " : "Belum tepat. "}
                  <span className="font-medium text-slate-600">{q.explain}</span>
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      {finished && (
        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl bg-amber-50 p-4">
          <PartyPopper className="h-7 w-7 text-amber-500" />
          <p className="min-w-0 flex-1 font-extrabold text-navy-700">
            {score === topic.quiz.length
              ? "Sempurna! Kamu bintang Bahasa Inggris hari ini!"
              : score >= Math.ceil(topic.quiz.length / 2)
                ? "Bagus sekali! Sedikit lagi sempurna."
                : "Tidak apa-apa, belajar itu proses. Coba lagi yuk!"}
            <span className="block text-sm font-semibold text-slate-500">
              Skor akhirmu {score} dari {topic.quiz.length} soal.
            </span>
          </p>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 font-extrabold text-white transition hover:opacity-90"
            style={{ backgroundColor: topic.color }}
          >
            <RotateCcw className="h-4 w-4" /> Main Lagi
          </button>
        </div>
      )}
    </div>
  );
}
