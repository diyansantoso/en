"use client";

import { useEffect, useMemo, useState } from "react";
import { LEVELS } from "../../data/curriculum";
import { getAllVocabulary, getChapter } from "../../data/chapters";
import { loadCustomVocab } from "../../lib/adminOverrides";
import type { Chapter, VocabItem } from "../../lib/types";
import { Flashcard } from "../../components/Flashcard";
import { AudioButton } from "../../components/AudioButton";
import { SpeechSettingsBar } from "../../components/SpeechSettingsBar";
import { SectionTitle } from "../../components/ui";
import { cx } from "../../lib/utils";
import { useFocusSession } from "../../lib/focusSession";

export default function VocabularyPage() {
  const all = useMemo(() => getAllVocabulary(), []);
  const [custom, setCustom] = useState<{ chapter: Chapter; item: VocabItem }[]>([]);
  const [level, setLevel] = useState<string>("ALL");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<"cards" | "list">("cards");
  const [cardIndex, setCardIndex] = useState(0);
  useFocusSession(mode === "cards");

  useEffect(() => {
    setCustom(
      loadCustomVocab()
        .map((v) => ({ chapter: getChapter(v.chapterId), item: v.item }))
        .filter((v): v is { chapter: Chapter; item: VocabItem } => Boolean(v.chapter))
    );
  }, []);

  const merged = [...all, ...custom];

  const filtered = merged.filter((v) => {
    if (level !== "ALL" && v.chapter.level !== level) return false;
    if (query) {
      const q = query.toLowerCase();
      return v.item.word.toLowerCase().includes(q) || v.item.translation.toLowerCase().includes(q);
    }
    return true;
  });

  const current = filtered[Math.min(cardIndex, Math.max(0, filtered.length - 1))];

  return (
    <div className={cx("mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8", mode === "cards" && "em-session")}>
      <SectionTitle
        title="Vocabulary Practice — Latihan Kosakata"
        subtitle={`${merged.length} kosakata dari bab yang terbit, lengkap dengan fonetik, contoh kalimat, dan audio. Tap kartu untuk membalik dan melihat artinya.`}
      />
      <div className="mb-5">
        <SpeechSettingsBar />
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <select
          value={level}
          onChange={(e) => { setLevel(e.target.value); setCardIndex(0); }}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-navy-700 outline-none focus:border-brand"
        >
          <option value="ALL">Semua Level</option>
          {LEVELS.map((l) => (
            <option key={l.code} value={l.code}>{l.code} — {l.name}</option>
          ))}
        </select>
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setCardIndex(0); }}
          placeholder="Cari kata atau arti…"
          className="min-w-[12rem] flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand sm:max-w-xs"
        />
        <div className="flex rounded-xl border border-slate-300 bg-white p-1">
          <button
            type="button"
            onClick={() => setMode("cards")}
            className={cx("rounded-lg px-3 py-1.5 text-sm font-semibold", mode === "cards" ? "bg-navy-700 text-white" : "text-slate-600")}
          >
            Flashcard
          </button>
          <button
            type="button"
            onClick={() => setMode("list")}
            className={cx("rounded-lg px-3 py-1.5 text-sm font-semibold", mode === "list" ? "bg-navy-700 text-white" : "text-slate-600")}
          >
            Daftar
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-500">
          Tidak ada kosakata yang cocok. Coba kata kunci atau level lain.
        </p>
      ) : mode === "cards" ? (
        <div className="em-session-scroll mx-auto w-full max-w-xl">
          <p className="mb-3 text-center text-sm font-semibold text-slate-500">
            Kartu {Math.min(cardIndex + 1, filtered.length)} dari {filtered.length}
            {current && ` · Bab ${current.chapter.number} Level ${current.chapter.level} — ${current.chapter.title}`}
          </p>
          {current && <Flashcard key={`${current.chapter.id}-${current.item.word}`} item={current.item} />}
          <div className="em-session-actions mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={cardIndex === 0}
              onClick={() => setCardIndex((i) => Math.max(0, i - 1))}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
            >
              ← Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => setCardIndex(Math.floor(Math.random() * filtered.length))}
              className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              Acak
            </button>
            <button
              type="button"
              disabled={cardIndex >= filtered.length - 1}
              onClick={() => setCardIndex((i) => Math.min(filtered.length - 1, i + 1))}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
            >
              Berikutnya →
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((v) => (
            <div key={`${v.chapter.id}-${v.item.word}`} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-navy-700">
                    {v.item.word} <span className="font-normal text-slate-400">{v.item.phonetic}</span>
                  </p>
                  <p className="text-sm text-slate-500">{v.item.translation}</p>
                </div>
                <AudioButton text={v.item.word} size="sm" />
              </div>
              <p className="mt-2 text-sm italic text-slate-600">“{v.item.example}”</p>
              <p className="text-xs text-slate-400">{v.item.exampleTranslation}</p>
              <p className="mt-2 text-xs font-semibold text-slate-400">
                Level {v.chapter.level} · Bab {v.chapter.number} — {v.chapter.title}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
