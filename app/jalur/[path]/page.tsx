import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock, Lock, Route } from "lucide-react";
import {
  AGE_PATHS,
  KID_10_12_CHAPTER_ORDER,
  KID_7_9_CHAPTER_ORDER,
  KID_TOPICS_10_12,
  KID_TOPICS_7_9,
  getAgePath,
} from "../../../data/agePaths";
import { CHAPTER_INDEX, LEVELS, getChapterMeta } from "../../../data/curriculum";
import { hasKidsVersion } from "../../../data/kids";
import { AgePathPicker } from "../../../components/AgePathPicker";
import { KidsLearning } from "../../../components/KidsLearning";
import { VocabDailyCard } from "../../../components/VocabDailyCard";

export function generateStaticParams() {
  return AGE_PATHS.map((p) => ({ path: p.id }));
}

export function generateMetadata({ params }: { params: { path: string } }): Metadata {
  const path = getAgePath(params.path);
  if (!path) return { title: "Jalur Belajar — English Mastery" };
  return {
    title: `Jalur ${path.name} ${path.ageLabel} — English Mastery`,
    description: `${path.tagline} ${path.schoolLabel}, level ${path.cefrLabel}.`,
  };
}

function ChapterOrderList({ ids, color }: { ids: string[]; color: string }) {
  return (
    <ol className="relative mt-4 space-y-2.5 before:absolute before:bottom-6 before:left-[2.35rem] before:top-6 before:w-0.5 before:bg-slate-200">
      {ids.map((id, i) => {
        const meta = getChapterMeta(id);
        if (!meta) return null;
        const inner = (
          <>
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white"
              style={{ backgroundColor: meta.comingSoon ? "#cbd5e1" : color }}
            >
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-bold text-navy-700">
                Bab {meta.level}-{meta.number}: {meta.titleId}
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <Clock className="h-3.5 w-3.5" /> ±{meta.estimatedMinutes} menit
                {meta.comingSoon && <span className="font-bold text-amber-600">· Segera hadir</span>}
                {!meta.comingSoon && (hasKidsVersion(meta.id)
                  ? <span className="font-bold text-emerald-600">· Ada Versi Anak</span>
                  : <span className="font-bold text-amber-600">· Versi anak segera hadir</span>)}
              </span>
            </span>
            {meta.comingSoon ? (
              <Lock className="h-5 w-5 shrink-0 text-slate-300" />
            ) : (
              <ArrowRight className="h-5 w-5 shrink-0" style={{ color }} />
            )}
          </>
        );
        const cls =
          "relative flex min-h-[64px] items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-card";
        return (
          <li key={id}>
            {meta.comingSoon ? (
              <div className={cls}>{inner}</div>
            ) : (
              <Link href={`/learn/${meta.level}/${meta.id}?versi=anak`} className={`${cls} transition hover:-translate-y-0.5 hover:shadow-soft`}>
                {inner}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function LevelRoadmap({ codes, color }: { codes: string[]; color: string }) {
  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      {codes.map((code) => {
        const level = LEVELS.find((l) => l.code === code);
        if (!level) return null;
        const chapters = CHAPTER_INDEX.filter((c) => c.level === code);
        const published = chapters.filter((c) => !c.comingSoon);
        return (
          <div key={code} className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-extrabold text-white"
                style={{ backgroundColor: level.color }}
              >
                {level.code}
              </span>
              <span className="text-xs font-bold text-slate-400">
                {published.length}/{chapters.length} bab terbit
              </span>
            </div>
            <h3 className="mt-3 font-extrabold text-navy-700">
              {level.name} <span className="font-semibold text-slate-400">· {level.nameId}</span>
            </h3>
            <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-slate-500">{level.descriptionId}</p>
            {published.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-sm">
                {published.slice(0, 4).map((c) => (
                  <li key={c.id}>
                    <Link href={`/learn/${c.level}/${c.id}`} className="font-semibold hover:underline" style={{ color }}>
                      Bab {c.number}: {c.titleId}
                    </Link>
                  </li>
                ))}
                {published.length > 4 && (
                  <li className="text-slate-400">+ {published.length - 4} bab lain yang sudah terbit</li>
                )}
              </ul>
            )}
            {chapters.some((c) => c.comingSoon) && (
              <p className="mt-2 text-xs font-semibold text-amber-600">
                Bab berikutnya level ini: segera hadir.
              </p>
            )}
            <Link
              href={`/levels/${level.code}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold hover:underline"
              style={{ color }}
            >
              <BookOpen className="h-4 w-4" /> Lihat semua bab {level.code}
            </Link>
          </div>
        );
      })}
    </div>
  );
}

export default function JalurDetailPage({ params }: { params: { path: string } }) {
  const path = getAgePath(params.path);
  if (!path) notFound();

  return (
    <div>
      {/* Kepala jalur */}
      <section style={{ backgroundColor: path.kid ? path.softBg : "#142b4a" }}>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <p
            className="inline-flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wide"
            style={{ color: path.kid ? path.color : "#7dd3fc" }}
          >
            <Route className="h-4 w-4" /> Jalur {path.name} · {path.ageLabel}
          </p>
          <h1
            className={`mt-3 font-extrabold leading-tight ${path.kid ? "text-4xl text-navy-700 sm:text-5xl" : "text-3xl text-white sm:text-4xl"}`}
          >
            {path.id === "anak-7-9" && "Halo, Anak Ceria! Ayo Bermain Kata 🎈"}
            {path.id === "anak-10-12" && "Halo, Anak Hebat! Siap Jadi Jago Bahasa Inggris? 🚀"}
            {path.id === "remaja" && "Jalur Remaja: dari A2 menuju B2"}
            {path.id === "dewasa" && "Jalur Dewasa: A1 sampai C2, Lengkap"}
          </h1>
          <p className={`mt-3 max-w-2xl leading-relaxed ${path.kid ? "text-lg text-slate-600" : "text-slate-300"}`}>
            {path.tagline} {path.howLearn}
          </p>
          <p className="mt-4 flex flex-wrap gap-2 text-xs font-extrabold">
            <span className="rounded-full bg-white px-3 py-1.5 text-navy-700 shadow-card">{path.schoolLabel}</span>
            <span className="rounded-full px-3 py-1.5 text-white" style={{ backgroundColor: path.color }}>
              Level {path.cefrLabel}
            </span>
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-10">
          <VocabDailyCard kid={path.kid} />
        </div>

        {path.id === "anak-7-9" && (
          <>
            <KidsLearning topics={KID_TOPICS_7_9} big />
            <h2 className="mt-12 text-2xl font-extrabold text-navy-700">
              Bab A1 untuk Didampingi Orang Tua / Guru
            </h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-slate-500">
              Setelah bermain kata di atas, anak bisa mulai bab A1 paling awal bersama pendamping.
              Cukup 10–15 menit sehari, yang penting gembira.
            </p>
            <ChapterOrderList ids={KID_7_9_CHAPTER_ORDER} color={path.color} />
          </>
        )}

        {path.id === "anak-10-12" && (
          <>
            <KidsLearning topics={KID_TOPICS_10_12} />
            <h2 className="mt-12 text-2xl font-extrabold text-navy-700">
              Urutan Bab A1 yang Disarankan untuk Kelas 4–6 SD
            </h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-slate-500">
              Bab-bab ini topiknya paling dekat dengan dunia anak. Selesaikan satu bab, kerjakan
              kuisnya (target nilai 80%), lalu lanjut ke bab berikutnya. Bab bertema orang dewasa
              seperti pekerjaan dan bepergian bisa menyusul setelahnya di halaman Level A1.
            </p>
            <ChapterOrderList ids={KID_10_12_CHAPTER_ORDER} color={path.color} />
            <p className="mt-5 rounded-2xl bg-emerald-50 p-4 text-sm leading-relaxed text-emerald-800">
              <strong>Untuk orang tua/guru:</strong> buat akun gratis agar progres dan nilai kuis
              anak tersimpan di dashboard. Materi topik anak di halaman ini bisa dimainkan langsung
              tanpa akun.
            </p>
          </>
        )}

        {path.id === "remaja" && (
          <>
            <h2 className="text-2xl font-extrabold text-navy-700">Peta Jalan Remaja</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-slate-500">
              Belum yakin kemampuanmu? Mulai dari A1 untuk pemanasan, atau langsung A2 bila dasar
              sudah kuat. Target jalur ini: A2 tuntas di SMP, B1–B2 selama SMA — bekal ujian sekolah
              dan persiapan kuliah.
            </p>
            <LevelRoadmap codes={["A1", "A2", "B1", "B2"]} color={path.color} />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                { t: "1. Kuasai fondasi", d: "Selesaikan A2: rutinitas, past simple, rencana masa depan, dan percakapan sehari-hari." },
                { t: "2. Naik ke B1", d: "Present perfect, conditional, passive voice, dan menyampaikan pendapat — materi inti SMP–SMA." },
                { t: "3. Tembus B2", d: "Menulis argumen, diskusi formal, dan kosakata akademik untuk ujian dan kuliah." },
              ].map((s) => (
                <div key={s.t} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
                  <h3 className="font-extrabold text-navy-700">{s.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{s.d}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {path.id === "dewasa" && (
          <>
            <h2 className="text-2xl font-extrabold text-navy-700">Enam Level CEFR, Satu Jalur Penuh</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-slate-500">
              Mulai dari level yang sesuai kemampuanmu, selesaikan bab demi bab, lulus ujian akhir
              (nilai minimal 80%), dan unduh sertifikat penyelesaian tiap level.
            </p>
            <LevelRoadmap codes={["A1", "A2", "B1", "B2", "C1", "C2"]} color={path.color} />
          </>
        )}

        {/* Ganti jalur */}
        <h2 className="mt-14 text-center text-2xl font-extrabold text-navy-700">Ganti Jalur Kapan Pun</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-slate-500">
          Umur bertambah, jalur ikut naik. Progres babmu tidak hilang saat berganti jalur.
        </p>
        <div className="mt-7">
          <AgePathPicker compact />
        </div>
      </div>
    </div>
  );
}
