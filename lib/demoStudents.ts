// ─── Data siswa demo untuk Admin Dashboard (mode demo) ──────────────────────
// Di mode Supabase, admin membaca data siswa asli dari tabel profiles /
// quiz_attempts. Di mode demo, data di bawah ini dipakai sebagai contoh
// agar halaman admin tetap berfungsi dan bisa dievaluasi.

export interface DemoStudent {
  id: string;
  name: string;
  email: string;
  level: string;
  completedChapters: number;
  totalChapters: number;
  averageScore: number;
  quizzesTaken: number;
  lastActive: string;
}

export const DEMO_STUDENTS: DemoStudent[] = [
  { id: "ds-1", name: "Ayu Lestari", email: "ayu@example.com", level: "A2", completedChapters: 14, totalChapters: 20, averageScore: 86, quizzesTaken: 16, lastActive: "2026-12-11" },
  { id: "ds-2", name: "Budi Santoso", email: "budi@example.com", level: "A1", completedChapters: 9, totalChapters: 20, averageScore: 78, quizzesTaken: 10, lastActive: "2026-12-10" },
  { id: "ds-3", name: "Citra Dewi", email: "citra@example.com", level: "B1", completedChapters: 6, totalChapters: 20, averageScore: 91, quizzesTaken: 8, lastActive: "2026-12-11" },
  { id: "ds-4", name: "Dedi Kurnia", email: "dedi@example.com", level: "A1", completedChapters: 20, totalChapters: 20, averageScore: 88, quizzesTaken: 22, lastActive: "2026-12-09" },
  { id: "ds-5", name: "Eka Putri", email: "eka@example.com", level: "A2", completedChapters: 3, totalChapters: 20, averageScore: 72, quizzesTaken: 4, lastActive: "2026-12-08" },
];
