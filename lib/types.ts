// ─── Tipe data kurikulum English Mastery ────────────────────────────────────

export interface VocabItem {
  word: string;
  translation: string;
  phonetic: string;
  example: string;
  exampleTranslation: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
  translation: string;
}

export interface TheorySection {
  heading: string;
  content: string;
  formula?: string;
  bullets?: string[];
}

export interface MistakeItem {
  wrong: string;
  correct: string;
  note: string;
}

export type PracticeType = "fill" | "mcq" | "arrange" | "error" | "translate";

export interface PracticeItem {
  type: PracticeType;
  instruction: string;
  question: string;
  options?: string[];
  /** Jawaban benar. Untuk type "arrange": kata-kata dalam urutan yang benar, dipisah spasi. */
  answer: string;
  explanation: string;
}

export type QuizType = "mcq" | "truefalse" | "fill" | "arrange";

export interface QuizQuestion {
  type: QuizType;
  question: string;
  /** Teks bacaan (untuk soal reading comprehension). */
  passage?: string;
  options?: string[];
  /** mcq/truefalse/fill: string jawaban benar. arrange: kata-kata urutan benar dipisah spasi. */
  answer: string;
  explanation: string;
}

/** Struktur A–H setiap bab pembelajaran. */
export interface Chapter {
  id: string; // contoh: "a1-01"
  level: string; // "A1" | "A2" | "B1" | "B2" | "C1" | "C2"
  number: number;
  title: string;
  titleId: string;
  // A. Learning Objectives
  objectives: string[];
  competencies: string[];
  estimatedMinutes: number;
  // B. Introduction
  introductionId: string;
  introductionEn: string;
  whenToUse: string;
  // C. Learning Materials
  theory: TheorySection[];
  commonMistakes: MistakeItem[];
  // D. Vocabulary (15 kata per bab)
  vocabulary: VocabItem[];
  // E. Examples and Conversations
  examples: { en: string; id: string }[];
  dialogueTitle: string;
  dialogue: DialogueLine[];
  // F. Practice (5 latihan)
  practice: PracticeItem[];
  // G. Lesson Summary
  summary: string[];
  keyVocabulary: string[];
  grammarPoints: string[];
  // Latihan tambahan: menulis, membaca, mendengarkan
  writingTask: string;
  readingPassage: string;
  readingQuestions: QuizQuestion[];
  listeningText: string;
  listeningQuestions: QuizQuestion[];
  // H. Final Quiz (10 soal)
  quiz: QuizQuestion[];
}

export interface ChapterMeta {
  id: string;
  level: string;
  number: number;
  title: string;
  titleId: string;
  estimatedMinutes: number;
  /** true = bab belum diterbitkan; tampil sebagai "Segera hadir" (terkunci). */
  comingSoon: boolean;
}

export interface LevelMeta {
  code: string; // "A1"
  name: string; // "Beginner"
  nameId: string; // "Pemula"
  description: string;
  descriptionId: string;
  color: string; // warna aksen (hex)
  cefr: string;
}

export interface QuizAttempt {
  id: string;
  chapterId?: string;
  level?: string;
  kind: "quiz" | "exam";
  score: number; // 0–100
  total: number;
  correct: number;
  passed: boolean;
  date: string; // ISO
}

export interface CertificateData {
  id: string; // nomor sertifikat unik, contoh: EM-2026-A1-7K2Q9X
  level: string;
  userName: string;
  date: string; // ISO
  score: number; // nilai ujian akhir
}

export interface StudyLogEntry {
  date: string; // YYYY-MM-DD
  minutes: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  dailyTargetMinutes: number;
  level: string; // level aktif
  isAdmin: boolean;
  createdAt: string;
}

export interface ProgressState {
  completedChapters: Record<string, { completedAt: string; bestScore: number }>;
  attempts: QuizAttempt[];
  certificates: CertificateData[];
  studyLog: StudyLogEntry[];
}

/** Versi anak (kelas 4–6 SD) dari sebuah bab: target grammar/kosakata inti
 * sama dengan bab umum, tetapi contoh, dialog, cerita, dan latihan diganti
 * konteks dunia anak. */
export interface KidsVocabItem {
  word: string;
  translation: string;
  emoji: string;
  example: string;
  exampleTranslation: string;
}

export interface KidsChapter {
  chapterId: string; // contoh: "a1-02"
  /** Judul seru versi anak, Bahasa Indonesia. */
  titleKid: string;
  /** Pengantar sederhana dan menyemangati (Bahasa Indonesia). */
  intro: string;
  objectives: string[]; // 3 tujuan sederhana
  theory: TheorySection[]; // 2–3 bagian, penjelasan pendek
  commonMistakes: MistakeItem[]; // 2 kesalahan umum versi anak
  vocabulary: KidsVocabItem[]; // 10–12 kata inti bab
  examples: { en: string; id: string }[]; // 8 contoh konteks anak
  dialogueTitle: string;
  dialogue: DialogueLine[]; // 6–8 baris antar anak/guru/orang tua
  practice: PracticeItem[]; // 5 latihan (mcq/fill/arrange)
  summary: string[]; // 4 ringkasan
  writingTask: string;
  readingPassage: string; // cerita pendek anak, 5–7 kalimat
  readingQuestions: QuizQuestion[]; // 3 soal mcq/truefalse
  listeningText: string; // teks dengar pendek konteks anak
  listeningQuestions: QuizQuestion[]; // 3 soal mcq/truefalse
  quiz: QuizQuestion[]; // 8 soal kuis akhir versi anak
}
