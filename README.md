# English Mastery — Learn English A1 to C2

Platform pembelajaran Bahasa Inggris berbasis CEFR (Common European Framework of Reference for Languages),
dari **A1 (Beginner)** sampai **C2 (Proficiency)**. Dibangun dengan **Next.js 14 (App Router) + TypeScript +
Tailwind CSS + Supabase**.

## Fitur

- **18 halaman fungsional**: Landing, Register/Login, Dashboard Siswa, Level, Detail Kursus, Halaman Pelajaran,
  Kosakata (flashcard + audio), Grammar, Listening, Speaking, Reading, Writing, Kuis Interaktif, Ujian Akhir,
  Progres, Sertifikat, Profil, dan Admin Dashboard.
- **Kurikulum CEFR A1–C2**: 6 level × 20 bab. **Level A1 lengkap (20 bab)** dengan struktur A–H penuh.
  Level A2–C2: bab pertama tiap level ditulis penuh sebagai pola; bab berikutnya berstatus **“Segera hadir”**
  (terkunci, bukan konten kosong).
- **Struktur bab A–H**: Tujuan → Pengantar dwibahasa → Materi (teori, rumus, benar vs salah) → 15 Kosakata
  ber-audio → Contoh & Dialog → Latihan interaktif → Ringkasan → Kuis 10 soal dengan pembahasan.
- **Audio (Web Speech API)**: Text-to-Speech untuk semua kata, kalimat, dan dialog. Aksen American (en-US) /
  British (en-GB), kecepatan 0.75× / 1× / 1.25×, Play / Pause / Replay. Ada peringatan bila browser tidak mendukung.
- **Speaking**: rekam suara (MediaRecorder) + putar ulang; pengenalan suara (SpeechRecognition) menampilkan
  transkrip sebagai bahan banding. **Aplikasi ini tidak menilai skor pengucapan** — hal itu dijelaskan jujur di UI.
- **Kuis & ujian**: soal dan opsi diacak, umpan balik langsung + pembahasan, nilai minimal lulus **80%** (bisa
  diubah admin), bisa diulang, bab berikutnya terkunci sampai bab sebelumnya lulus.
- **Sertifikat**: per level (A1–C2), hanya setelah semua bab + ujian akhir lulus. Unduh PDF (jsPDF) dengan
  nomor sertifikat unik. Berisi keterangan bahwa ini **sertifikat penyelesaian kursus internal, BUKAN
  sertifikasi resmi CEFR**.
- **Admin Dashboard**: statistik, kelola status terbit bab, tambah kosakata & soal kuis, pantau nilai siswa,
  kelola sertifikat, atur nilai lulus & kunci bab.

## Mode Demo vs Mode Supabase

Aplikasi **bisa dibuka tanpa Supabase** (mode demo):

| | Mode Demo (tanpa `.env.local`) | Mode Supabase |
|---|---|---|
| Akun | Tersimpan di browser (localStorage) | Supabase Auth (email/password) |
| Progres | localStorage | PostgreSQL + localStorage (sinkron) |
| Banner | Ada pemberitahuan “Mode Demo” di atas halaman | Tidak ada banner |

**Akun demo:**
- Siswa: `siswa@demo.id` / `demo123`
- Admin: `admin@englishmastery.id` / `admin123`

## Cara Menjalankan (Lokal)

```bash
# 1. Masuk ke folder proyek
cd english-mastery-nextjs

# 2. Install dependensi
npm install

# 3. (Opsional) Salin .env.example menjadi .env.local dan isi kredensial Supabase
cp .env.example .env.local

# 4. Jalankan mode pengembangan
npm run dev
# Buka http://localhost:3000

# 5. Build produksi
npm run build
npm run start
```

## Setup Supabase (Mode Penuh)

1. Buat project di [supabase.com](https://supabase.com) (gratis).
2. Buka **SQL Editor** → tempel seluruh isi `supabase/schema.sql` → **Run**.
   Skema ini membuat tabel: `profiles`, `levels`, `lessons`, `vocabulary`, `quiz_questions`,
   `quiz_attempts`, `lesson_progress`, `certificates`, `study_log`, `settings` — beserta
   **Row Level Security** (siswa hanya bisa mengakses datanya sendiri; admin terpisah) dan
   seed data level A1–C2 + metadata 120 bab + pengaturan default.
3. Buka **Settings → API**, salin **Project URL** dan **anon public key**.
4. Isi `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key-anda>
   ```
5. **Jadikan akunmu admin:** daftar lewat aplikasi, lalu di SQL Editor jalankan:
   ```sql
   update public.profiles set is_admin = true where email = 'email@anda.com';
   ```
6. (Opsional) Aktifkan **Storage** dan buat bucket `audio` (publik) untuk file MP3 —
   skema sudah menyertakan policy-nya. Tanpa ini, audio memakai Web Speech API.

> **Keamanan:** jangan pernah commit file `.env.local` atau menulis kunci asli di README/chat.
> `.env.example` hanya berisi placeholder.

## Deploy ke Vercel

1. Push repo ini ke GitHub (mis. `diyansantoso/en`).
2. Buka [vercel.com](https://vercel.com) → **Add New → Project** → pilih repo GitHub.
3. Framework terdeteksi otomatis (Next.js). Tidak perlu pengaturan build khusus.
4. Tambahkan **Environment Variables** (bila memakai Supabase):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Klik **Deploy**. Setiap push ke branch utama akan men-deploy ulang otomatis.
6. (Opsional) Tambahkan domain sendiri di **Settings → Domains** (mis. `en.diyan.eu.org`).

## Struktur Proyek

```
english-mastery-nextjs/
├── app/                    # Halaman (App Router)
│   ├── page.tsx            # Landing page
│   ├── auth/login|register # Masuk & daftar
│   ├── dashboard/          # Dashboard siswa
│   ├── levels/             # Daftar level
│   ├── levels/[level]/     # Detail kursus + daftar bab
│   ├── learn/[level]/[chapter]/  # Halaman pelajaran (struktur A–H)
│   ├── vocabulary/ grammar/ listening/ speaking/ reading/ writing/
│   ├── quiz/[level]/[chapter]/   # Kuis interaktif
│   ├── exam/[level]/       # Ujian akhir (timer, lulus 80%)
│   ├── progress/ certificates/ profile/ admin/
│   ├── layout.tsx          # Layout + font Plus Jakarta Sans
│   └── globals.css         # Tailwind + animasi
├── components/             # AudioButton, SpeechSettingsBar, Flashcard,
│                           # QuizRunner, CertificatePDF, Navbar, ui
├── data/
│   ├── curriculum.ts       # Metadata 6 level + 120 bab (judul, status terbit)
│   └── chapters/           # Konten bab penuh (25 bab terbit)
│       ├── a1-01.ts … a1-20.ts
│       ├── a2-01.ts b1-01.ts b2-01.ts c1-01.ts c2-01.ts
│       └── index.ts
├── lib/
│   ├── types.ts            # Tipe data (Chapter, QuizQuestion, dsb.)
│   ├── supabase.ts         # Client Supabase + deteksi mode demo
│   ├── auth.tsx            # Auth (Supabase / demo localStorage)
│   ├── progress.tsx        # Progres, kuis, sertifikat, log belajar
│   ├── locking.ts          # Aturan kunci bab & ujian
│   ├── exams.ts            # Penyusun soal ujian akhir
│   ├── speech.ts           # Web Speech API (TTS)
│   ├── settings.ts         # Pengaturan admin
│   ├── adminOverrides.ts   # Override admin + konten kustom
│   └── demoStudents.ts     # Data siswa contoh (mode demo)
├── supabase/
│   └── schema.sql          # Skema + RLS + seed data
├── public/                 # Aset statis
├── .env.example            # Template variabel lingkungan (placeholder)
└── README.md
```

## Menambah Bab Baru

1. Tulis file konten di `data/chapters/`, contoh: `data/chapters/a2-02.ts` —
   tiru struktur `data/chapters/a1-01.ts` (tipe `Chapter` di `lib/types.ts`).
2. Daftarkan di `data/chapters/index.ts` (import + masukkan ke `ALL_CHAPTERS`).
3. Ubah `comingSoon: true` menjadi `false` untuk bab tersebut di `data/curriculum.ts`.
4. (Opsional) Tambahkan baris yang sama di `supabase/schema.sql` (tabel `lessons`)
   atau ubah lewat Admin Dashboard → Level & Bab → **Terbitkan**
   (hanya bisa untuk bab yang sudah punya file konten).
5. Jalankan `npm run build` untuk memastikan tidak ada error.

## Audio MP3 (Opsional)

Aplikasi memakai **Web Speech API** secara default (tanpa file audio). Bila ingin audio
rekaman profesional:

1. Buat bucket `audio` di Supabase Storage (publik).
2. Upload file MP3, contoh: `audio/a1-01-dialogue.mp3`.
3. Ganti pemakaian `AudioButton` pada komponen terkait dengan tag `<audio>` yang
   menunjuk ke URL publik file tersebut (lihat `components/AudioButton.tsx`).

## Sertifikat — Keterangan Penting

Sertifikat yang diterbitkan aplikasi ini adalah **sertifikat penyelesaian kursus internal
English Mastery**, bukan sertifikasi resmi CEFR. Keterangan ini tercantum di halaman
sertifikat dan di dalam file PDF-nya.

## Troubleshooting

| Gejala | Penyebab & Solusi |
|---|---|
| Banner “Mode Demo” muncul | `.env.local` belum diisi / kredensial tidak valid. Isi sesuai bagian Setup Supabase. |
| Tombol audio tidak bersuara | Browser tidak mendukung Web Speech API. Coba Google Chrome / Edge terbaru. |
| Tidak bisa masuk sebagai admin | Akun belum ditandai admin. Jalankan `update profiles set is_admin = true ...` (lihat di atas). |
| `npm run build` gagal | Jalankan `npm install` dulu; pastikan Node.js 18+ (`node --version`). |
| Data hilang setelah ganti browser | Mode demo memakai localStorage per-browser. Hubungkan Supabase agar data tersimpan di server. |

## Lisensi

Kode sumber proyek ini bebas dipakai dan dikembangkan untuk pembelajaran.
Konten pelajaran (teks, soal, dialog) dibuat untuk keperluan edukasi.
