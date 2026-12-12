import Link from "next/link";
import { ArrowRight, BookOpen, Headphones, Mic, Award, BarChart3, CheckCircle2, GraduationCap, Lock } from "lucide-react";
import { LEVELS, CHAPTER_INDEX } from "../data/curriculum";
import { ALL_CHAPTERS } from "../data/chapters";
import { AgePathPicker } from "../components/AgePathPicker";

const FEATURES = [
  {
    icon: BookOpen,
    title: "Kurikulum CEFR A1–C2",
    text: "6 level, 120 bab terstruktur dari pemula sampai mahir. Setiap bab punya tujuan, teori dwibahasa, kosakata, dialog, latihan, dan kuis.",
  },
  {
    icon: Headphones,
    title: "Audio & Listening",
    text: "Text-to-Speech untuk setiap kata dan kalimat. Pilih aksen American atau British, atur kecepatan 0.75×–1.25×, dan latih listening comprehension.",
  },
  {
    icon: Mic,
    title: "Speaking Practice",
    text: "Rekam suaramu, putar ulang, dan bandingkan dengan transkrip. Tanpa klaim skor palsu — latihan yang jujur dan bisa diulang.",
  },
  {
    icon: BarChart3,
    title: "Progres Terlacak",
    text: "Dashboard menampilkan progres per level, nilai kuis, riwayat belajar, dan target harian. Bab berikutnya terbuka setelah bab sebelumnya lulus.",
  },
  {
    icon: Award,
    title: "Sertifikat per Level",
    text: "Lulus ujian akhir (nilai ≥ 80%) dan unduh sertifikat PDF bernomor unik untuk tiap level A1–C2.",
  },
  {
    icon: CheckCircle2,
    title: "Kuis & Ujian Otomatis",
    text: "Soal dan opsi diacak, umpan balik langsung dengan pembahasan, dan bisa diulang sampai lulus.",
  },
];

export default function LandingPage() {
  const published = ALL_CHAPTERS.length;
  const totalVocab = ALL_CHAPTERS.reduce((n, c) => n + c.vocabulary.length, 0);
  const totalQuiz = ALL_CHAPTERS.reduce((n, c) => n + c.quiz.length, 0);

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-700 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-sky-300">
              <GraduationCap className="h-4 w-4" /> CEFR A1 – C2 · MATERI DWIBAHASA
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Kuasai Bahasa Inggris dari A1 sampai C2.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Belajar teori, dengarkan pelafalan, latih bicara, kerjakan kuis, lulus ujian,
              dan dapatkan sertifikat — semuanya dalam satu platform, selangkah demi selangkah.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-brand-dark"
              >
                Mulai Belajar Gratis <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/levels"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/25 transition hover:bg-white/20"
              >
                Lihat Kurikulum
              </Link>
            </div>
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-extrabold">6</p>
                <p className="text-xs text-slate-400">Level CEFR</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold">{published}</p>
                <p className="text-xs text-slate-400">Bab diterbitkan</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold">{totalVocab}+</p>
                <p className="text-xs text-slate-400">Kosakata ber-audio</p>
              </div>
            </div>
          </div>

          {/* Kartu level mini */}
          <div className="grid gap-3 sm:grid-cols-2">
            {LEVELS.map((level) => {
              const count = CHAPTER_INDEX.filter((c) => c.level === level.code && !c.comingSoon).length;
              const total = CHAPTER_INDEX.filter((c) => c.level === level.code).length;
              return (
                <Link
                  key={level.code}
                  href={`/levels/${level.code}`}
                  className="group rounded-2xl bg-white/95 p-5 text-navy-700 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold text-white"
                      style={{ backgroundColor: level.color }}
                    >
                      {level.code}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {count}/{total} bab
                    </span>
                  </div>
                  <p className="mt-3 font-bold">{level.name}</p>
                  <p className="text-sm text-slate-500">{level.nameId}</p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">{level.descriptionId}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jalur umur */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <h2 className="text-center text-2xl font-extrabold text-navy-700 sm:text-3xl">
          Belajar Sesuai Umurmu
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">
          Anak kelas 5 SD, remaja SMP–SMA, dan orang dewasa belajar dengan cara berbeda.
          Pilih jalurnya — topik, tampilan, dan urutan materinya menyesuaikan.
        </p>
        <div className="mt-9">
          <AgePathPicker />
        </div>
      </section>

      {/* Fitur */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="text-center text-2xl font-extrabold text-navy-700 sm:text-3xl">
          Semua yang kamu butuhkan untuk fasih berbahasa Inggris
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">
          Bukan sekadar daftar video. Setiap bab dirancang seperti pelajaran sungguhan: ada tujuan,
          teori, contoh, latihan, dan kuis dengan pembahasan.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-bold text-navy-700">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cara kerja */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="text-center text-2xl font-extrabold text-navy-700 sm:text-3xl">Cara belajar di English Mastery</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {[
              { n: "1", t: "Daftar & pilih level", d: "Buat akun gratis, mulai dari A1 atau ikuti rekomendasi levelmu." },
              { n: "2", t: "Pelajari bab demi bab", d: "Baca teori, dengarkan audio, hafalkan kosakata dengan flashcard." },
              { n: "3", t: "Latihan & kuis", d: "Kerjakan latihan interaktif dan kuis 10 soal. Lulus (≥80%) untuk membuka bab berikutnya." },
              { n: "4", t: "Ujian & sertifikat", d: "Selesaikan semua bab, lulus ujian akhir, dan unduh sertifikat PDF levelmu." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-700 text-sm font-extrabold text-white">
                  {s.n}
                </span>
                <h3 className="mt-3 font-bold text-navy-700">{s.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-navy-600"
            >
              Buat Akun & Mulai dari A1 <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-400">
              <Lock className="h-3.5 w-3.5" /> {totalQuiz} soal kuis sudah tersedia di {published} bab yang diterbitkan.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
