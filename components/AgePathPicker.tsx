"use client";

import Link from "next/link";
import { ArrowRight, Baby, Backpack, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import { AGE_PATHS, type AgePathId } from "../data/agePaths";
import { useAgePath } from "../lib/agePath";
import { cx } from "../lib/utils";

const ICONS: Record<AgePathId, typeof Baby> = {
  "anak-7-9": Baby,
  "anak-10-12": Backpack,
  remaja: Sparkles,
  dewasa: Briefcase,
};

/** Empat kartu pemilih jalur umur. Klik = simpan pilihan + buka halaman jalur. */
export function AgePathPicker({ compact = false }: { compact?: boolean }) {
  const { pathId, setPathId } = useAgePath();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {AGE_PATHS.map((p) => {
        const Icon = ICONS[p.id];
        const selected = pathId === p.id;
        return (
          <Link
            key={p.id}
            href={`/jalur/${p.id}`}
            onClick={() => setPathId(p.id)}
            className={cx(
              "group relative flex min-h-[180px] min-w-0 flex-col rounded-3xl border-2 bg-white p-5 shadow-card transition active:scale-[0.99] hover:-translate-y-0.5 hover:shadow-soft",
              selected ? "border-transparent" : "border-slate-200"
            )}
            style={selected ? { borderColor: p.color, backgroundColor: p.softBg } : undefined}
            aria-current={selected ? "true" : undefined}
          >
            {selected && (
              <span
                className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white"
                style={{ backgroundColor: p.color }}
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Jalurmu
              </span>
            )}
            <span
              className={cx(
                "inline-flex items-center justify-center rounded-2xl text-white",
                p.kid ? "h-14 w-14" : "h-12 w-12"
              )}
              style={{ backgroundColor: p.color }}
            >
              <Icon className={p.kid ? "h-8 w-8" : "h-6 w-6"} />
            </span>
            <p className={cx("mt-4 font-extrabold text-navy-700", p.kid ? "text-xl" : "text-lg")}>
              {p.name} <span className="whitespace-nowrap" style={{ color: p.color }}>{p.ageLabel}</span>
            </p>
            <p className="mt-1 flex flex-wrap gap-1.5 text-xs font-bold">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">{p.schoolLabel}</span>
              <span className="rounded-full px-2.5 py-1 text-white" style={{ backgroundColor: p.color }}>{p.cefrLabel}</span>
            </p>
            <p className={cx("mt-3 leading-relaxed text-slate-600", p.kid ? "text-base" : "text-sm")}>{p.tagline}</p>
            {!compact && <p className="mt-2 text-sm leading-relaxed text-slate-500">{p.howLearn}</p>}
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold" style={{ color: p.color }}>
              {selected ? "Lanjut di jalur ini" : "Pilih jalur ini"}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
