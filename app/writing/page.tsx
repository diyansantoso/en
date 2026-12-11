"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { LEVELS } from "../../data/curriculum";
import { ALL_CHAPTERS } from "../../data/chapters";
import { SectionTitle } from "../../components/ui";
import { PenLine, Save, Trash2 } from "lucide-react";
import { cx } from "../../lib/utils";

interface SavedWriting {
  chapterId: string;
  text: string;
  savedAt: string;
}

const KEY = "em-writings";

function loadWritings(): SavedWriting[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SavedWriting[]) : [];
  } catch {
    return [];
  }
}

export default function WritingPage() {
  const [level, setLevel] = useState<string>("ALL");
  const [chapterId, setChapterId] = useState<string>(ALL_CHAPTERS[0]?.id || "");
  const [text, setText] = useState("");
  const [saved, setSaved] = useState<SavedWriting[]>([]);
  const [notice, setNotice] = useState("");

  const chapters = useMemo(
    () => ALL_CHAPTERS.filter((c) => level === "ALL" || c.level === level),
    [level]
  );
  const chapter = chapters.find((c) => c.id === chapterId) || chapters[0];

  useEffect(() => {
    setSaved(loadWritings());
  }, []);

  useEffect(() => {
    if (!chapter) return;
    const found = loadWritings().find((w) => w.chapterId === chapter.id);
    setText(found?.text || "");
  }, [chapter]);

  function save() {
    if (!chapter || !text.trim()) return;
    const list = loadWritings().filter((w) => w.chapterId !== chapter.id);
    list.unshift({ chapterId: chapter.id, text: text.trim(), savedAt: new Date().toISOString() });
    try {
      window.localStorage.setItem(KEY, JSON.stringify(list));
      window.localStorage.setItem(`em-writing-${chapter.id}`, text.trim());
    } catch {
      /* abaikan */
    }
    setSaved(list);
    setNotice("Tulisan tersimpan di browser ini.");
    setTimeout(() => setNotice(""), 2500);
  }

  function remove(chapterIdToRemove: string) {
    const list = loadWritings().filter((w) => w.chapterId !== chapterIdToRemove);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(list));
      window.localStorage.removeItem(`em-writing-${chapterIdToRemove}`);
    } catch {
      /* abaikan */
    }
    setSaved(list);
    if (chapterIdToRemove === chapter?.id) setText("");
  }

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <SectionTitle
        title="Writing Practice — Latihan Menulis"
        subtitle="Pilih tugas menulis dari bab yang sudah terbit, tulis dalam Bahasa Inggris, lalu simpan. Tulisanmu tersimpan di browser ini."
      />

      <div className="mb-5 flex flex-wrap gap-3">
        <select
          value={level}
          onChange={(e) => {
            setLevel(e.target.value);
            const first = ALL_CHAPTERS.find((c) => e.target.value === "ALL" || c.level === e.target.value);
            if (first) setChapterId(first.id);
          }}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-navy-700 outline-none focus:border-brand"
        >
          <option value="ALL">Semua Level</option>
          {LEVELS.map((l) => (
            <option key={l.code} value={l.code}>{l.code} — {l.name}</option>
          ))}
        </select>
        <select
          value={chapter?.id || ""}
          onChange={(e) => setChapterId(e.target.value)}
          className="min-w-[16rem] flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-navy-700 outline-none focus:border-brand"
        >
          {chapters.map((c) => (
            <option key={c.id} value={c.id}>Level {c.level} · Bab {c.number}: {c.title}</option>
          ))}
        </select>
      </div>

      {chapter && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <h2 className="flex items-center gap-2 font-bold text-navy-700">
            <PenLine className="h-5 w-5 text-brand" /> Tugas Menulis — Bab {chapter.number}: {chapter.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{chapter.writingTask}</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
            placeholder="Tulis jawabanmu di sini dalam Bahasa Inggris…"
            className="mt-4 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-400">{wordCount} kata</span>
            <button
              type="button"
              onClick={save}
              disabled={!text.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600 disabled:opacity-40"
            >
              <Save className="h-4 w-4" /> Simpan Tulisan
            </button>
          </div>
          {notice && <p className="mt-2 text-sm font-semibold text-emerald-600">{notice}</p>}
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Tips: periksa kembali ejaan, tanda baca, dan struktur kalimatmu sebelum menyimpan.
            Bandingkan dengan contoh kalimat di bab terkait.
          </p>
        </div>
      )}

      {saved.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-3 text-lg font-bold text-navy-700">Tulisan Tersimpan</h2>
          <div className="space-y-3">
            {saved.map((w) => {
              const ch = ALL_CHAPTERS.find((c) => c.id === w.chapterId);
              return (
                <div key={w.chapterId} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-bold text-navy-700">
                      {ch ? `Level ${ch.level} · Bab ${ch.number}: ${ch.title}` : w.chapterId}
                    </p>
                    <button
                      type="button"
                      onClick={() => remove(w.chapterId)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Hapus
                    </button>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{w.text}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    Disimpan {new Date(w.savedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })} ·{" "}
                    <Link href={`/learn/${ch?.level}/${w.chapterId}`} className={cx("font-semibold text-brand hover:underline")}>
                      Buka babnya
                    </Link>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
