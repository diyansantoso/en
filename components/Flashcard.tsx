"use client";

import { useState } from "react";
import { AudioButton } from "./AudioButton";
import { RotateCcw } from "lucide-react";
import type { VocabItem } from "../lib/types";

export function Flashcard({ item }: { item: VocabItem }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective-1000 h-56 w-full cursor-pointer" onClick={() => setFlipped(!flipped)}>
      <div className={`preserve-3d relative h-full w-full transition-transform duration-500 ${flipped ? "rotate-y-180" : ""}`}>
        {/* Depan: kata Inggris */}
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-navy-700 p-5 text-center text-white shadow-card">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Tap untuk melihat arti</p>
          <p className="mt-2 text-3xl font-bold">{item.word}</p>
          <p className="mt-1 text-sm text-slate-300">{item.phonetic}</p>
          <div className="mt-4" onClick={(e) => e.stopPropagation()}>
            <AudioButton text={item.word} label="Dengarkan" size="sm" className="bg-white/15 text-white hover:bg-white/25" />
          </div>
        </div>
        {/* Belakang: arti + contoh */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-brand bg-white p-5 text-center shadow-card">
          <p className="text-2xl font-bold text-navy-700">{item.translation}</p>
          <p className="mt-2 text-sm italic text-slate-600">“{item.example}”</p>
          <p className="mt-1 text-xs text-slate-500">{item.exampleTranslation}</p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand">
            <RotateCcw className="h-3.5 w-3.5" /> Tap untuk kembali
          </span>
        </div>
      </div>
    </div>
  );
}
