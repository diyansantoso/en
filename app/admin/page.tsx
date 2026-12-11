"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CHAPTER_INDEX, LEVELS } from "../../data/curriculum";
import { ALL_CHAPTERS, getChapter } from "../../data/chapters";
import { useAuth } from "../../lib/auth";
import { useProgress } from "../../lib/progress";
import { getSupabase, isSupabaseConfigured } from "../../lib/supabase";
import { loadSettings, saveSettings } from "../../lib/settings";
import { DEMO_STUDENTS, type DemoStudent } from "../../lib/demoStudents";
import {
  loadChapterOverrides, saveChapterOverride,
  loadCustomQuiz, saveCustomQuiz, removeCustomQuiz,
  loadCustomVocab, saveCustomVocab, removeCustomVocab,
} from "../../lib/adminOverrides";
import { Card, CardBody, CardHeader, Badge, SectionTitle, Stat, EmptyState } from "../../components/ui";
import { ShieldCheck, Info } from "lucide-react";
import { cx } from "../../lib/utils";
import type { ChapterMeta, QuizQuestion, QuizType, VocabItem } from "../../lib/types";

type Tab = "stats" | "chapters" | "vocab" | "quiz" | "students" | "settings";

const TABS: { id: Tab; label: string }[] = [
  { id: "stats", label: "Statistik" },
  { id: "chapters", label: "Level & Bab" },
  { id: "vocab", label: "Kosakata" },
  { id: "quiz", label: "Kuis" },
  { id: "students", label: "Siswa & Nilai" },
  { id: "settings", label: "Pengaturan" },
];

export default function AdminPage() {
  const { user, loading, isDemo } = useAuth();
  const { state, revokeCertificate } = useProgress();
  const [tab, setTab] = useState<Tab>("stats");
  const [chapters, setChapters] = useState<ChapterMeta[]>(CHAPTER_INDEX);
  const [students, setStudents] = useState<DemoStudent[]>(DEMO_STUDENTS);
  const [studentsSource, setStudentsSource] = useState<"demo" | "supabase">("demo");

  // Reset kata sandi member
  const [resetTarget, setResetTarget] = useState<DemoStudent | null>(null);
  const [resetPassword, setResetPassword] = useState("");
  const [resetBusy, setResetBusy] = useState(false);
  const [resetError, setResetError] = useState("");
  const [resetDone, setResetDone] = useState(false);

  // Pengaturan
  const [passingGrade, setPassingGrade] = useState(80);
  const [lockingEnabled, setLockingEnabled] = useState(true);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Kosakata
  const [vocabChapterId, setVocabChapterId] = useState("a1-01");
  const [vocabForm, setVocabForm] = useState<VocabItem>({ word: "", translation: "", phonetic: "", example: "", exampleTranslation: "" });
  const [customVocabList, setCustomVocabList] = useState(loadCustomVocab());

  // Kuis
  const [quizChapterId, setQuizChapterId] = useState("a1-01");
  const [quizType, setQuizType] = useState<QuizType>("mcq");
  const [quizForm, setQuizForm] = useState({ question: "", options: "", answer: "", explanation: "" });
  const [customQuizList, setCustomQuizList] = useState(loadCustomQuiz());

  useEffect(() => {
    const s = loadSettings();
    setPassingGrade(s.passingGrade);
    setLockingEnabled(s.lockingEnabled);
    setChapters(applyOverridesLocal());
    // Coba baca siswa dari Supabase bila dikonfigurasi.
    if (isSupabaseConfigured) {
      const supabase = getSupabase();
      if (supabase) {
        void (async () => {
          try {
            const { data } = await supabase.from("profiles").select("id, name, email, active_level").eq("is_admin", false);
            if (data && data.length > 0) {
              setStudents(
                data.map((p) => ({
                  id: p.id,
                  name: p.name,
                  email: p.email,
                  level: p.active_level || "A1",
                  completedChapters: 0,
                  totalChapters: 20,
                  averageScore: 0,
                  quizzesTaken: 0,
                  lastActive: "—",
                }))
              );
              setStudentsSource("supabase");
            }
          } catch {
            /* tetap pakai data demo */
          }
        })();
      }
    }
  }, []);

  function generateTempPassword(): string {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    const bytes = new Uint8Array(10);
    window.crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => chars[b % chars.length]).join("");
  }

  function openReset(student: DemoStudent) {
    setResetTarget(student);
    setResetPassword(generateTempPassword());
    setResetError("");
    setResetDone(false);
  }

  async function handleResetPassword() {
    if (!resetTarget) return;
    if (resetPassword.length < 6) {
      setResetError("Kata sandi minimal 6 karakter.");
      return;
    }
    setResetBusy(true);
    setResetError("");
    try {
      const supabase = getSupabase();
      const { data } = supabase ? await supabase.auth.getSession() : { data: { session: null } };
      const token = data.session?.access_token;
      if (!token) {
        setResetError("Sesi login tidak ditemukan. Masuk ulang sebagai admin.");
        setResetBusy(false);
        return;
      }
      const res = await fetch("/api/admin/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ userId: resetTarget.id, newPassword: resetPassword }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setResetError(json?.error || "Gagal mereset kata sandi. Coba lagi.");
      } else {
        setResetDone(true);
      }
    } catch {
      setResetError("Gagal menghubungi server. Periksa koneksi lalu coba lagi.");
    }
    setResetBusy(false);
  }

  function applyOverridesLocal(): ChapterMeta[] {
    const ov = loadChapterOverrides();
    return CHAPTER_INDEX.map((m) =>
      ov[m.id]?.comingSoon !== undefined ? { ...m, comingSoon: Boolean(ov[m.id].comingSoon) } : m
    );
  }

  function toggleComingSoon(meta: ChapterMeta) {
    const hasContent = ALL_CHAPTERS.some((c) => c.id === meta.id);
    // Bab tanpa materi tidak bisa diterbitkan.
    if (meta.comingSoon && !hasContent) return;
    saveChapterOverride(meta.id, { comingSoon: !meta.comingSoon });
    setChapters(applyOverridesLocal());
  }

  async function handleSaveSettings() {
    const next = { passingGrade: Math.max(50, Math.min(100, passingGrade)), lockingEnabled };
    saveSettings(next);
    if (isSupabaseConfigured) {
      const supabase = getSupabase();
      if (supabase) {
        try {
          await supabase.from("settings").upsert({ key: "passing_grade", value: String(next.passingGrade) }, { onConflict: "key" });
          await supabase.from("settings").upsert({ key: "locking_enabled", value: String(next.lockingEnabled) }, { onConflict: "key" });
        } catch {
          /* abaikan */
        }
      }
    }
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  }

  function handleAddVocab() {
    if (!vocabForm.word.trim() || !vocabForm.translation.trim()) return;
    saveCustomVocab({ chapterId: vocabChapterId, item: { ...vocabForm, word: vocabForm.word.trim(), translation: vocabForm.translation.trim() } });
    setCustomVocabList(loadCustomVocab());
    setVocabForm({ word: "", translation: "", phonetic: "", example: "", exampleTranslation: "" });
  }

  function handleAddQuiz() {
    if (!quizForm.question.trim() || !quizForm.answer.trim() || !quizForm.explanation.trim()) return;
    const options = quizForm.options.split(",").map((o) => o.trim()).filter(Boolean);
    if ((quizType === "mcq" || quizType === "truefalse") && options.length < 2) return;
    const question: QuizQuestion = {
      type: quizType,
      question: quizForm.question.trim(),
      options: quizType === "mcq" || quizType === "truefalse" ? options : undefined,
      answer: quizForm.answer.trim(),
      explanation: quizForm.explanation.trim(),
    };
    saveCustomQuiz({ chapterId: quizChapterId, question });
    setCustomQuizList(loadCustomQuiz());
    setQuizForm({ question: "", options: "", answer: "", explanation: "" });
  }

  const stats = useMemo(() => {
    const published = chapters.filter((c) => !c.comingSoon).length;
    const totalVocab = ALL_CHAPTERS.reduce((n, c) => n + c.vocabulary.length, 0) + customVocabList.length;
    const totalQuiz = ALL_CHAPTERS.reduce((n, c) => n + c.quiz.length, 0) + customQuizList.length;
    const avgScore = students.length > 0 ? Math.round(students.reduce((n, s) => n + s.averageScore, 0) / students.length) : 0;
    return { published, totalVocab, totalQuiz, avgScore, students: students.length };
  }, [chapters, customVocabList, customQuizList, students]);

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-12 text-center text-slate-500">Memuat…</div>;

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState
          title="Masuk dulu untuk membuka Admin"
          description="Halaman admin hanya untuk akun dengan peran admin."
          action={
            <Link href="/auth/login" className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white">
              Masuk
            </Link>
          }
        />
      </div>
    );
  }

  if (!user.isAdmin) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState
          title="Akses ditolak"
          description={`Akun ${user.email} bukan admin. Hanya admin yang bisa membuka dashboard ini.`}
          action={
            <Link href="/dashboard" className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white">
              Kembali ke Dashboard
            </Link>
          }
        />
      </div>
    );
  }

  const vocabChapter = getChapter(vocabChapterId);
  const quizChapter = getChapter(quizChapterId);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <SectionTitle
        title="Admin Dashboard"
        subtitle={`Selamat datang, ${user.name}. Kelola kurikulum, konten, siswa, dan pengaturan platform.`}
      />

      {isDemo && (
        <div className="mb-5 flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-800">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Mode demo:</strong> perubahan admin tersimpan di browser ini (localStorage).
            Hubungkan Supabase di <code className="font-semibold">.env.local</code> agar data admin tersimpan di database.
          </p>
        </div>
      )}

      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cx(
              "rounded-full px-4 py-2 text-sm font-bold transition",
              tab === t.id ? "bg-navy-700 text-white" : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-100"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "stats" && (
        <div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Siswa terdaftar" value={String(stats.students)} sub={studentsSource === "demo" ? "data contoh (mode demo)" : "dari Supabase"} />
            <Stat label="Bab diterbitkan" value={`${stats.published} / 120`} sub="A1 lengkap 20 bab" />
            <Stat label="Kosakata total" value={String(stats.totalVocab)} sub={`${customVocabList.length} ditambahkan admin`} />
            <Stat label="Soal kuis total" value={String(stats.totalQuiz)} sub={`${customQuizList.length} ditambahkan admin`} />
          </div>
          <Card className="mt-6">
            <CardHeader title="Rata-rata Nilai Siswa" subtitle={`Rata-rata seluruh siswa: ${stats.avgScore}%`} />
            <CardBody>
              <div className="space-y-3">
                {students.map((s) => (
                  <div key={s.id} className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-slate-700">{s.name} <span className="text-slate-400">· Level {s.level}</span></span>
                    <span className="flex items-center gap-3">
                      <span className="text-slate-500">{s.completedChapters}/{s.totalChapters} bab</span>
                      <Badge color={s.averageScore >= 80 ? "#059669" : "#d97706"}>{s.averageScore}%</Badge>
                    </span>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
          <Card className="mt-6">
            <CardHeader title="Sertifikat yang Diterbitkan (akun ini)" subtitle="Admin dapat mencabut sertifikat bila diperlukan" />
            <CardBody>
              {state.certificates.length === 0 ? (
                <p className="text-sm text-slate-500">Belum ada sertifikat pada akun ini.</p>
              ) : (
                <div className="space-y-2">
                  {state.certificates.map((c) => (
                    <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 px-4 py-3 text-sm">
                      <span>
                        <strong className="text-navy-700">Level {c.level}</strong> · {c.userName} · No: <code className="text-xs">{c.id}</code>
                      </span>
                      <button
                        type="button"
                        onClick={() => revokeCertificate(c.id)}
                        className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                      >
                        Cabut Sertifikat
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      )}

      {tab === "chapters" && (
        <div className="space-y-6">
          <p className="rounded-xl bg-sky-50 px-4 py-3 text-sm text-sky-800">
            <ShieldCheck className="mr-1 inline h-4 w-4" />
            Atur status terbit bab. Bab yang ditandai “Segera hadir” terkunci untuk semua siswa.
            Bab tanpa materi tidak bisa diterbitkan — tulis dulu materinya (lihat README bagian “Menambah Bab Baru”).
          </p>
          {LEVELS.map((level) => {
            const list = chapters.filter((c) => c.level === level.code);
            const published = list.filter((c) => !c.comingSoon).length;
            return (
              <Card key={level.code}>
                <CardHeader title={`Level ${level.code} — ${level.name}`} subtitle={`${published}/${list.length} bab terbit`} />
                <CardBody className="space-y-2">
                  {list.map((meta) => {
                    const hasContent = ALL_CHAPTERS.some((c) => c.id === meta.id);
                    return (
                      <div key={meta.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 px-4 py-2.5 text-sm">
                        <span className="font-medium text-slate-700">
                          Bab {meta.number}: {meta.title}
                          {!hasContent && <span className="ml-2 text-xs text-slate-400">(belum ada materi)</span>}
                        </span>
                        <span className="flex items-center gap-2">
                          <Badge color={meta.comingSoon ? "#94a3b8" : "#059669"}>
                            {meta.comingSoon ? "Segera hadir" : "Terbit"}
                          </Badge>
                          <button
                            type="button"
                            disabled={meta.comingSoon && !hasContent}
                            onClick={() => toggleComingSoon(meta)}
                            title={meta.comingSoon && !hasContent ? "Bab ini belum punya materi, jadi tidak bisa diterbitkan" : undefined}
                            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            {meta.comingSoon ? "Terbitkan" : "Sembunyikan"}
                          </button>
                        </span>
                      </div>
                    );
                  })}
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}

      {tab === "vocab" && (
        <Card>
          <CardHeader title="Kelola Kosakata" subtitle="Tambahkan kosakata ke bab yang sudah terbit. Kosakata tambahan langsung muncul di halaman bab dan latihan kosakata." />
          <CardBody className="space-y-4">
            <select
              value={vocabChapterId}
              onChange={(e) => setVocabChapterId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-700 outline-none focus:border-brand sm:max-w-md"
            >
              {ALL_CHAPTERS.map((c) => (
                <option key={c.id} value={c.id}>Level {c.level} · Bab {c.number}: {c.title}</option>
              ))}
            </select>
            {vocabChapter && (
              <div>
                <p className="mb-2 text-sm font-bold text-navy-700">Kosakata bab ini ({vocabChapter.vocabulary.length} bawaan + {customVocabList.filter((v) => v.chapterId === vocabChapterId).length} tambahan):</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[...vocabChapter.vocabulary, ...customVocabList.filter((v) => v.chapterId === vocabChapterId).map((v) => v.item)].map((v) => {
                    const isCustom = customVocabList.some((cv) => cv.chapterId === vocabChapterId && cv.item.word === v.word);
                    return (
                      <div key={v.word} className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 px-3 py-2 text-sm">
                        <span><strong className="text-navy-700">{v.word}</strong> <span className="text-slate-400">{v.phonetic}</span> — {v.translation}</span>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => { removeCustomVocab(vocabChapterId, v.word); setCustomVocabList(loadCustomVocab()); }}
                            className="shrink-0 rounded-md px-2 py-1 text-xs font-bold text-red-600 hover:bg-red-50"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="mb-3 font-bold text-navy-700">Tambah Kosakata Baru</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input value={vocabForm.word} onChange={(e) => setVocabForm({ ...vocabForm, word: e.target.value })} placeholder="Kata (English) *" className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand" />
                <input value={vocabForm.translation} onChange={(e) => setVocabForm({ ...vocabForm, translation: e.target.value })} placeholder="Terjemahan (Indonesia) *" className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand" />
                <input value={vocabForm.phonetic} onChange={(e) => setVocabForm({ ...vocabForm, phonetic: e.target.value })} placeholder="Fonetik, contoh: /bʊk/" className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand" />
                <input value={vocabForm.example} onChange={(e) => setVocabForm({ ...vocabForm, example: e.target.value })} placeholder="Contoh kalimat (English)" className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand" />
                <input value={vocabForm.exampleTranslation} onChange={(e) => setVocabForm({ ...vocabForm, exampleTranslation: e.target.value })} placeholder="Terjemahan contoh kalimat" className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand sm:col-span-2" />
              </div>
              <button
                type="button"
                onClick={handleAddVocab}
                disabled={!vocabForm.word.trim() || !vocabForm.translation.trim()}
                className="mt-3 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-40"
              >
                Tambah Kosakata
              </button>
            </div>
          </CardBody>
        </Card>
      )}

      {tab === "quiz" && (
        <Card>
          <CardHeader title="Kelola Kuis" subtitle="Tambahkan soal ke kuis bab yang sudah terbit. Soal tambahan langsung muncul di kuis bab tersebut." />
          <CardBody className="space-y-4">
            <select
              value={quizChapterId}
              onChange={(e) => setQuizChapterId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-700 outline-none focus:border-brand sm:max-w-md"
            >
              {ALL_CHAPTERS.map((c) => (
                <option key={c.id} value={c.id}>Level {c.level} · Bab {c.number}: {c.title}</option>
              ))}
            </select>
            {quizChapter && (
              <div>
                <p className="mb-2 text-sm font-bold text-navy-700">Soal bab ini ({quizChapter.quiz.length} bawaan + {customQuizList.filter((q) => q.chapterId === quizChapterId).length} tambahan):</p>
                <div className="space-y-2">
                  {[...quizChapter.quiz, ...customQuizList.filter((q) => q.chapterId === quizChapterId).map((q) => q.question)].map((q, i) => {
                    const isCustom = customQuizList.some((cq) => cq.chapterId === quizChapterId && cq.question.question === q.question);
                    return (
                      <div key={`${q.question}-${i}`} className="flex items-start justify-between gap-2 rounded-lg border border-slate-100 px-3 py-2 text-sm">
                        <span><strong className="text-navy-700">{i + 1}. [{q.type}]</strong> {q.question} <span className="text-slate-400">→ {q.answer}</span></span>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => { removeCustomQuiz(quizChapterId, q.question); setCustomQuizList(loadCustomQuiz()); }}
                            className="shrink-0 rounded-md px-2 py-1 text-xs font-bold text-red-600 hover:bg-red-50"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="mb-3 font-bold text-navy-700">Tambah Soal Baru</p>
              <div className="grid gap-3">
                <select
                  value={quizType}
                  onChange={(e) => setQuizType(e.target.value as QuizType)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-navy-700 outline-none focus:border-brand"
                >
                  <option value="mcq">Pilihan ganda (mcq)</option>
                  <option value="truefalse">Benar / Salah (truefalse)</option>
                  <option value="fill">Melengkapi kalimat (fill)</option>
                  <option value="arrange">Menyusun kalimat (arrange)</option>
                </select>
                <input value={quizForm.question} onChange={(e) => setQuizForm({ ...quizForm, question: e.target.value })} placeholder="Pertanyaan *" className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand" />
                {(quizType === "mcq" || quizType === "truefalse") && (
                  <input value={quizForm.options} onChange={(e) => setQuizForm({ ...quizForm, options: e.target.value })} placeholder="Pilihan jawaban, dipisah koma (contoh: apple, book, cat, dog) *" className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand" />
                )}
                <input value={quizForm.answer} onChange={(e) => setQuizForm({ ...quizForm, answer: e.target.value })} placeholder={quizType === "arrange" ? "Jawaban benar (kalimat lengkap, kata dipisah spasi) *" : "Jawaban benar *"} className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand" />
                <textarea value={quizForm.explanation} onChange={(e) => setQuizForm({ ...quizForm, explanation: e.target.value })} placeholder="Penjelasan jawaban *" rows={2} className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand" />
              </div>
              <button
                type="button"
                onClick={handleAddQuiz}
                disabled={!quizForm.question.trim() || !quizForm.answer.trim() || !quizForm.explanation.trim()}
                className="mt-3 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-40"
              >
                Tambah Soal
              </button>
            </div>
          </CardBody>
        </Card>
      )}

      {tab === "students" && (
        <Card>
          <CardHeader
            title="Siswa & Nilai"
            subtitle={studentsSource === "demo" ? "Data contoh (mode demo). Hubungkan Supabase untuk data siswa sungguhan." : "Data dari Supabase (tabel profiles)."}
          />
          <CardBody>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                    <th className="py-2 pr-3">Nama</th>
                    <th className="py-2 pr-3">Email</th>
                    <th className="py-2 pr-3">Level</th>
                    <th className="py-2 pr-3">Bab Selesai</th>
                    <th className="py-2 pr-3">Kuis</th>
                    <th className="py-2 pr-3">Rata-rata</th>
                    <th className="py-2 pr-3">Terakhir Aktif</th>
                    {studentsSource === "supabase" && <th className="py-2">Aksi</th>}
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.id} className="border-b border-slate-100 last:border-0">
                      <td className="py-2.5 pr-3 font-semibold text-navy-700">{s.name}</td>
                      <td className="py-2.5 pr-3 text-slate-500">{s.email}</td>
                      <td className="py-2.5 pr-3">{s.level}</td>
                      <td className="py-2.5 pr-3">{s.completedChapters}/{s.totalChapters}</td>
                      <td className="py-2.5 pr-3">{s.quizzesTaken}</td>
                      <td className="py-2.5 pr-3">
                        <Badge color={s.averageScore >= 80 ? "#059669" : "#d97706"}>{s.averageScore}%</Badge>
                      </td>
                      <td className="py-2.5 pr-3 text-slate-500">{s.lastActive}</td>
                      {studentsSource === "supabase" && (
                        <td className="py-2.5">
                          <button
                            type="button"
                            onClick={() => openReset(s)}
                            className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700 transition hover:bg-amber-100"
                          >
                            Reset Password
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      )}

      {resetTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-card">
            <h3 className="text-lg font-extrabold text-navy-700">Reset Kata Sandi Member</h3>
            <p className="mt-1 text-sm text-slate-500">
              {resetTarget.name} · {resetTarget.email}
            </p>
            {!resetDone ? (
              <>
                <label htmlFor="reset-password" className="mb-1 mt-4 block text-sm font-semibold text-slate-700">
                  Kata sandi sementara baru
                </label>
                <div className="flex gap-2">
                  <input
                    id="reset-password"
                    type="text"
                    value={resetPassword}
                    onChange={(e) => setResetPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-sm outline-none focus:border-brand"
                  />
                  <button
                    type="button"
                    onClick={() => setResetPassword(generateTempPassword())}
                    className="shrink-0 rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold text-slate-600 transition hover:bg-slate-100"
                  >
                    Acak
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Setelah disimpan, sampaikan kata sandi ini ke member (mis. lewat WhatsApp) dan minta dia
                  menggantinya di menu Profil setelah masuk.
                </p>
                {resetError && <p className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{resetError}</p>}
                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    disabled={resetBusy}
                    onClick={() => void handleResetPassword()}
                    className="flex-1 rounded-xl bg-navy-700 py-3 text-sm font-bold text-white transition hover:bg-navy-600 disabled:opacity-50"
                  >
                    {resetBusy ? "Menyimpan…" : "Simpan Kata Sandi Baru"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setResetTarget(null)}
                    className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100"
                  >
                    Batal
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-4 text-sm leading-relaxed text-emerald-800">
                  <p>
                    Kata sandi <strong>{resetTarget.name}</strong> sudah diganti menjadi:
                  </p>
                  <p className="mt-2 break-all font-mono text-base font-bold">{resetPassword}</p>
                  <p className="mt-2">Sampaikan ke member dan minta dia menggantinya di menu Profil setelah masuk.</p>
                </div>
                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => void navigator.clipboard?.writeText(resetPassword)}
                    className="flex-1 rounded-xl border border-slate-300 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                  >
                    Salin Kata Sandi
                  </button>
                  <button
                    type="button"
                    onClick={() => setResetTarget(null)}
                    className="flex-1 rounded-xl bg-navy-700 py-3 text-sm font-bold text-white transition hover:bg-navy-600"
                  >
                    Selesai
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {tab === "settings" && (
        <Card>
          <CardHeader title="Pengaturan Platform" subtitle="Pengaturan ini berlaku untuk semua siswa." />
          <CardBody className="space-y-5">
            <div>
              <label htmlFor="passing" className="mb-1 block text-sm font-semibold text-slate-700">
                Nilai minimal lulus kuis & ujian (%)
              </label>
              <input
                id="passing"
                type="number"
                min={50}
                max={100}
                value={passingGrade}
                onChange={(e) => setPassingGrade(Number(e.target.value))}
                className="w-full max-w-xs rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand"
              />
              <p className="mt-1 text-xs text-slate-400">Default: 80%. Berlaku untuk kuis bab dan ujian akhir.</p>
            </div>
            <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={lockingEnabled}
                onChange={(e) => setLockingEnabled(e.target.checked)}
                className="h-5 w-5 accent-[#2563eb]"
              />
              Kunci bab berurutan (bab berikutnya terbuka setelah bab sebelumnya lulus)
            </label>
            <div>
              <button
                type="button"
                onClick={() => void handleSaveSettings()}
                className="rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600"
              >
                Simpan Pengaturan
              </button>
              {settingsSaved && <p className="mt-2 text-sm font-semibold text-emerald-600">Pengaturan tersimpan.</p>}
            </div>
            <div className="rounded-xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-600">
              <p className="font-bold text-navy-700">Catatan</p>
              <p className="mt-1">
                Pengaturan disimpan di browser (mode demo) dan di tabel <code className="rounded bg-slate-200 px-1">settings</code> bila
                Supabase terhubung. Upload audio MP3: simpan file MP3 ke Supabase Storage bucket{" "}
                <code className="rounded bg-slate-200 px-1">audio</code>, lalu cantumkan URL-nya di materi bab
                (lihat README bagian “Audio MP3”).
              </p>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
