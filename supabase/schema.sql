-- ═══════════════════════════════════════════════════════════════════════════
-- English Mastery — Skema Database Supabase (PostgreSQL)
-- Cara pakai: buka Supabase Dashboard → SQL Editor → tempel seluruh file ini → Run.
-- Skema ini aman dijalankan ulang (idempotent) untuk tabel & policy.
-- ═══════════════════════════════════════════════════════════════════════════

-- ── Ekstensi ───────────────────────────────────────────────────────────────
create extension if not exists "pgcrypto";

-- ── Fungsi bantu ───────────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Cek apakah pengguna yang login adalah admin (dipakai policy RLS).
-- PL/pgSQL agar aman didefinisikan sebelum tabel profiles dibuat.
create or replace function public.is_admin()
returns boolean language plpgsql stable security definer as $$
begin
  return exists (select 1 from public.profiles where id = auth.uid() and is_admin = true);
end;
$$;

-- ── Tabel: profiles ────────────────────────────────────────────────────────
-- Satu baris per pengguna. Dibuat otomatis saat pendaftaran (lihat trigger di bawah).
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  name text not null,
  daily_target_minutes int not null default 30,
  active_level text not null default 'A1',
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ── Tabel: levels ──────────────────────────────────────────────────────────
create table if not exists public.levels (
  code text primary key,               -- 'A1' .. 'C2'
  name text not null,                  -- 'Beginner'
  name_id text not null,               -- 'Pemula'
  description text not null,
  description_id text not null,
  color text not null default '#2563eb',
  sort_order int not null default 0
);

-- ── Tabel: lessons ─────────────────────────────────────────────────────────
-- Metadata 120 bab + konten penuh (JSONB) untuk bab yang sudah terbit.
-- Struktur kolom "content" mengikuti tipe Chapter di lib/types.ts
-- (objectives, theory, vocabulary, dialogue, practice, quiz, dst).
create table if not exists public.lessons (
  id text primary key,                 -- contoh: 'a1-01'
  level text not null references public.levels (code) on delete cascade,
  number int not null,
  title text not null,
  title_id text not null,
  estimated_minutes int not null default 30,
  coming_soon boolean not null default true,
  content jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (level, number)
);

drop trigger if exists lessons_set_updated_at on public.lessons;
create trigger lessons_set_updated_at
  before update on public.lessons
  for each row execute function public.set_updated_at();

-- ── Tabel: vocabulary ──────────────────────────────────────────────────────
create table if not exists public.vocabulary (
  id uuid primary key default gen_random_uuid(),
  lesson_id text not null references public.lessons (id) on delete cascade,
  word text not null,
  translation text not null,
  phonetic text not null default '',
  example text not null default '',
  example_translation text not null default '',
  sort_order int not null default 0
);

-- ── Tabel: quiz_questions ──────────────────────────────────────────────────
create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id text not null references public.lessons (id) on delete cascade,
  type text not null check (type in ('mcq', 'truefalse', 'fill', 'arrange')),
  question text not null,
  passage text,
  options jsonb,                       -- array string (untuk mcq / truefalse)
  answer text not null,
  explanation text not null default '',
  sort_order int not null default 0
);

-- ── Tabel: quiz_attempts ───────────────────────────────────────────────────
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  chapter_id text,
  level text,
  kind text not null check (kind in ('quiz', 'exam')),
  score int not null check (score between 0 and 100),
  total int not null,
  correct int not null,
  passed boolean not null default false,
  created_at timestamptz not null default now()
);

-- ── Tabel: lesson_progress ─────────────────────────────────────────────────
create table if not exists public.lesson_progress (
  user_id uuid not null references public.profiles (id) on delete cascade,
  chapter_id text not null,
  completed boolean not null default true,
  best_score int not null default 0,
  completed_at timestamptz not null default now(),
  primary key (user_id, chapter_id)
);

-- ── Tabel: certificates ────────────────────────────────────────────────────
create table if not exists public.certificates (
  id text primary key,                 -- nomor sertifikat unik, contoh: EM-2026-A1-7K2Q9X
  user_id uuid not null references public.profiles (id) on delete cascade,
  level text not null,
  user_name text not null,
  exam_score int not null,
  issued_at timestamptz not null default now()
);

-- ── Tabel: study_log ───────────────────────────────────────────────────────
create table if not exists public.study_log (
  user_id uuid not null references public.profiles (id) on delete cascade,
  date date not null,
  minutes int not null default 0,
  primary key (user_id, date)
);

-- ── Tabel: settings ────────────────────────────────────────────────────────
create table if not exists public.settings (
  key text primary key,
  value text not null
);

-- ═══════════════════════════════════════════════════════════════════════════
-- Row Level Security (RLS)
-- Aturan: siswa hanya bisa mengakses datanya sendiri; admin (is_admin = true)
-- bisa membaca semua data dan menulis konten/pengaturan.
-- ═══════════════════════════════════════════════════════════════════════════
alter table public.profiles enable row level security;
alter table public.levels enable row level security;
alter table public.lessons enable row level security;
alter table public.vocabulary enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.certificates enable row level security;
alter table public.study_log enable row level security;
alter table public.settings enable row level security;

-- profiles
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert with check (id = auth.uid());
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- levels / lessons / vocabulary / quiz_questions: dibaca semua pengguna (termasuk tamu),
-- ditulis hanya oleh admin.
drop policy if exists "levels_read_all" on public.levels;
create policy "levels_read_all" on public.levels for select using (true);
drop policy if exists "levels_write_admin" on public.levels;
create policy "levels_write_admin" on public.levels for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "lessons_read_all" on public.lessons;
create policy "lessons_read_all" on public.lessons for select using (true);
drop policy if exists "lessons_write_admin" on public.lessons;
create policy "lessons_write_admin" on public.lessons for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "vocabulary_read_all" on public.vocabulary;
create policy "vocabulary_read_all" on public.vocabulary for select using (true);
drop policy if exists "vocabulary_write_admin" on public.vocabulary;
create policy "vocabulary_write_admin" on public.vocabulary for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "quiz_questions_read_all" on public.quiz_questions;
create policy "quiz_questions_read_all" on public.quiz_questions for select using (true);
drop policy if exists "quiz_questions_write_admin" on public.quiz_questions;
create policy "quiz_questions_write_admin" on public.quiz_questions for all using (public.is_admin()) with check (public.is_admin());

-- quiz_attempts / lesson_progress / certificates / study_log: milik sendiri (+ admin baca semua).
drop policy if exists "quiz_attempts_own" on public.quiz_attempts;
create policy "quiz_attempts_own" on public.quiz_attempts
  for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid());

drop policy if exists "lesson_progress_own" on public.lesson_progress;
create policy "lesson_progress_own" on public.lesson_progress
  for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid());

drop policy if exists "certificates_own" on public.certificates;
create policy "certificates_own" on public.certificates
  for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid());

drop policy if exists "study_log_own" on public.study_log;
create policy "study_log_own" on public.study_log
  for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid());

-- settings: dibaca semua pengguna login, ditulis hanya admin.
drop policy if exists "settings_read" on public.settings;
create policy "settings_read" on public.settings for select using (auth.uid() is not null);
drop policy if exists "settings_write_admin" on public.settings;
create policy "settings_write_admin" on public.settings for all using (public.is_admin()) with check (public.is_admin());

-- ── Trigger: buat profil otomatis saat pengguna mendaftar (Supabase Auth) ──
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ═══════════════════════════════════════════════════════════════════════════
-- Seed data: levels A1–C2
-- ═══════════════════════════════════════════════════════════════════════════
insert into public.levels (code, name, name_id, description, description_id, color, sort_order) values
  ('A1', 'Beginner', 'Pemula', 'For complete beginners. Learn the alphabet, greetings, everyday words, and the most basic grammar to introduce yourself and talk about your daily life.', 'Untuk pemula. Pelajari alfabet, sapaan, kosakata sehari-hari, dan tata bahasa paling dasar untuk memperkenalkan diri dan berbicara tentang kehidupan sehari-hari.', '#059669', 1),
  ('A2', 'Elementary', 'Dasar', 'Talk about routines, past events, and future plans. Handle shopping, travelling, and everyday conversations with confidence.', 'Bercerita tentang rutinitas, kejadian lampau, dan rencana masa depan. Mampu berbelanja, bepergian, dan bercakap sehari-hari dengan percaya diri.', '#2563eb', 2),
  ('B1', 'Intermediate', 'Menengah', 'Connect ideas, tell stories, give opinions, and handle professional conversations. Master the present perfect, conditionals, and passive voice.', 'Menghubungkan ide, bercerita, menyampaikan pendapat, dan menangani percakapan profesional. Menguasai present perfect, conditional, dan passive voice.', '#7c3aed', 3),
  ('B2', 'Upper Intermediate', 'Menengah Atas', 'Argue, discuss, and write formally. Use advanced grammar, academic and business English, and read critically.', 'Berdebat, berdiskusi, dan menulis formal. Menggunakan tata bahasa tingkat lanjut, Bahasa Inggris akademik dan bisnis, serta membaca kritis.', '#ea580c', 4),
  ('C1', 'Advanced', 'Mahir', 'Use English flexibly and precisely for academic and professional purposes. Master inversion, cleft sentences, collocations, and idioms.', 'Menggunakan Bahasa Inggris secara luwes dan tepat untuk keperluan akademik dan profesional. Menguasai inversion, cleft sentences, kolokasi, dan idiom.', '#db2777', 5),
  ('C2', 'Proficiency', 'Sangat Mahir', 'Near-native mastery. Understand nuance, figurative language, and complex discourse, and communicate with precision in any context.', 'Penguasaan hampir setara penutur asli. Memahami nuansa, bahasa kiasan, dan wacana kompleks, serta berkomunikasi dengan tepat dalam konteks apa pun.', '#142b4a', 6)
on conflict (code) do update set
  name = excluded.name,
  name_id = excluded.name_id,
  description = excluded.description,
  description_id = excluded.description_id,
  color = excluded.color,
  sort_order = excluded.sort_order;

-- Seed data: pengaturan default
insert into public.settings (key, value) values
  ('passing_grade', '80'),
  ('locking_enabled', 'true')
on conflict (key) do nothing;

-- ═══════════════════════════════════════════════════════════════════════════
-- Seed data: metadata 120 bab (lessons)
-- Dihasilkan dari data/curriculum.ts. Kolom "content" (JSONB) diisi lewat
-- aplikasi (data/chapters/*.ts) — lihat README bagian "Sinkronisasi Konten".
-- ═══════════════════════════════════════════════════════════════════════════
insert into public.lessons (id, level, number, title, title_id, estimated_minutes, coming_soon) values
  ('a1-01', 'A1', 1, 'Alphabet and Pronunciation', 'Alfabet dan Pelafalan', 30, false),
  ('a1-02', 'A1', 2, 'Greetings and Introductions', 'Sapaan dan Perkenalan', 30, false),
  ('a1-03', 'A1', 3, 'Numbers, Days and Time', 'Angka, Hari dan Waktu', 35, false),
  ('a1-04', 'A1', 4, 'Personal Information', 'Informasi Pribadi', 30, false),
  ('a1-05', 'A1', 5, 'To Be: am / is / are', 'To Be: am / is / are', 35, false),
  ('a1-06', 'A1', 6, 'Family and Friends', 'Keluarga dan Teman', 30, false),
  ('a1-07', 'A1', 7, 'Daily Activities', 'Aktivitas Sehari-hari', 35, false),
  ('a1-08', 'A1', 8, 'Simple Present Tense', 'Simple Present Tense', 40, false),
  ('a1-09', 'A1', 9, 'Asking Questions: Wh- and Yes/No', 'Bertanya: Wh- dan Yes/No', 40, false),
  ('a1-10', 'A1', 10, 'Describing People', 'Mendeskripsikan Orang', 35, false),
  ('a1-11', 'A1', 11, 'Food and Drinks', 'Makanan dan Minuman', 30, false),
  ('a1-12', 'A1', 12, 'At Home: Rooms and Furniture', 'Di Rumah: Ruangan dan Perabot', 30, false),
  ('a1-13', 'A1', 13, 'School and Classroom', 'Sekolah dan Ruang Kelas', 30, false),
  ('a1-14', 'A1', 14, 'Jobs and Occupations', 'Pekerjaan dan Profesi', 35, false),
  ('a1-15', 'A1', 15, 'Shopping: Prices and Money', 'Belanja: Harga dan Uang', 35, false),
  ('a1-16', 'A1', 16, 'Weather and Seasons', 'Cuaca dan Musim', 30, false),
  ('a1-17', 'A1', 17, 'Hobbies and Free Time', 'Hobi dan Waktu Luang', 30, false),
  ('a1-18', 'A1', 18, 'Travelling and Transport', 'Bepergian dan Transportasi', 35, false),
  ('a1-19', 'A1', 19, 'Health and the Body', 'Kesehatan dan Tubuh', 35, false),
  ('a1-20', 'A1', 20, 'A1 Review: Real-Life Conversations', 'Review A1: Percakapan Kehidupan Nyata', 45, false),
  ('a2-01', 'A2', 1, 'Daily Routines', 'Rutinitas Harian', 35, false),
  ('a2-02', 'A2', 2, 'Daily Routines: Talking About Habits', 'Rutinitas Harian: Membicarakan Kebiasaan', 30, true),
  ('a2-03', 'A2', 3, 'Past Simple 1: Regular Verbs', 'Past Simple 1: Kata Kerja Beraturan', 40, true),
  ('a2-04', 'A2', 4, 'Past Simple 2: Irregular Verbs', 'Past Simple 2: Kata Kerja Tidak Beraturan', 40, true),
  ('a2-05', 'A2', 5, 'Future Plans: will and going to', 'Rencana Masa Depan: will dan going to', 40, true),
  ('a2-06', 'A2', 6, 'Future Plans: Making Arrangements', 'Rencana Masa Depan: Membuat Janji', 35, true),
  ('a2-07', 'A2', 7, 'Countable and Uncountable Nouns 1', 'Kata Benda Countable dan Uncountable 1', 35, true),
  ('a2-08', 'A2', 8, 'Countable and Uncountable Nouns 2: some, any, much, many', 'Kata Benda 2: some, any, much, many', 35, true),
  ('a2-09', 'A2', 9, 'Comparatives', 'Comparatives (Perbandingan)', 35, true),
  ('a2-10', 'A2', 10, 'Superlatives', 'Superlatives (Tingkat Paling)', 35, true),
  ('a2-11', 'A2', 11, 'Modal Verbs: can, could, must, should', 'Modal Verbs: can, could, must, should', 40, true),
  ('a2-12', 'A2', 12, 'Modal Verbs: Advice and Obligation', 'Modal Verbs: Nasihat dan Kewajiban', 35, true),
  ('a2-13', 'A2', 13, 'Shopping and Travelling 1: At the Shop', 'Belanja dan Bepergian 1: Di Toko', 30, true),
  ('a2-14', 'A2', 14, 'Shopping and Travelling 2: At the Airport', 'Belanja dan Bepergian 2: Di Bandara', 35, true),
  ('a2-15', 'A2', 15, 'Giving Directions 1: In the City', 'Memberi Arah 1: Di Kota', 30, true),
  ('a2-16', 'A2', 16, 'Giving Directions 2: Asking for Help', 'Memberi Arah 2: Meminta Bantuan', 30, true),
  ('a2-17', 'A2', 17, 'Describing People and Places 1: Appearance', 'Mendeskripsikan 1: Penampilan', 35, true),
  ('a2-18', 'A2', 18, 'Describing People and Places 2: Cities and Homes', 'Mendeskripsikan 2: Kota dan Rumah', 35, true),
  ('a2-19', 'A2', 19, 'Everyday Conversations 1: Small Talk', 'Percakapan Sehari-hari 1: Obrolan Ringan', 30, true),
  ('a2-20', 'A2', 20, 'Everyday Conversations 2: Making Plans', 'Percakapan Sehari-hari 2: Membuat Rencana', 30, true),
  ('b1-01', 'B1', 1, 'Present Perfect Tense', 'Present Perfect Tense', 40, false),
  ('b1-02', 'B1', 2, 'Present Perfect: ever, never, just, already, yet', 'Present Perfect: ever, never, just, already, yet', 35, true),
  ('b1-03', 'B1', 3, 'Past Continuous Tense', 'Past Continuous Tense', 40, true),
  ('b1-04', 'B1', 4, 'Past Continuous vs Past Simple', 'Past Continuous vs Past Simple', 40, true),
  ('b1-05', 'B1', 5, 'Present Perfect Continuous', 'Present Perfect Continuous', 40, true),
  ('b1-06', 'B1', 6, 'Present Perfect vs Present Perfect Continuous', 'Present Perfect vs Present Perfect Continuous', 40, true),
  ('b1-07', 'B1', 7, 'First Conditional', 'First Conditional', 40, true),
  ('b1-08', 'B1', 8, 'Second Conditional', 'Second Conditional', 40, true),
  ('b1-09', 'B1', 9, 'Passive Voice: Present and Past', 'Passive Voice: Present dan Past', 40, true),
  ('b1-10', 'B1', 10, 'Passive Voice: Advanced Uses', 'Passive Voice: Penggunaan Lanjutan', 40, true),
  ('b1-11', 'B1', 11, 'Reported Speech: Statements', 'Reported Speech: Pernyataan', 40, true),
  ('b1-12', 'B1', 12, 'Reported Speech: Questions and Requests', 'Reported Speech: Pertanyaan dan Permintaan', 40, true),
  ('b1-13', 'B1', 13, 'Expressing Opinions', 'Menyampaikan Pendapat', 35, true),
  ('b1-14', 'B1', 14, 'Expressing Opinions: Agreeing and Disagreeing', 'Pendapat: Setuju dan Tidak Setuju', 35, true),
  ('b1-15', 'B1', 15, 'Storytelling 1: Sequencing Events', 'Bercerita 1: Mengurutkan Kejadian', 35, true),
  ('b1-16', 'B1', 16, 'Storytelling 2: A Personal Experience', 'Bercerita 2: Pengalaman Pribadi', 35, true),
  ('b1-17', 'B1', 17, 'Professional Conversations 1: Meetings', 'Percakapan Profesional 1: Rapat', 40, true),
  ('b1-18', 'B1', 18, 'Professional Conversations 2: Phone Calls and Emails', 'Percakapan Profesional 2: Telepon dan Email', 40, true),
  ('b1-19', 'B1', 19, 'Reading Comprehension 1: Articles', 'Reading Comprehension 1: Artikel', 40, true),
  ('b1-20', 'B1', 20, 'Reading Comprehension 2: Stories and Reports', 'Reading Comprehension 2: Cerita dan Laporan', 40, true),
  ('b2-01', 'B2', 1, 'Advanced Grammar: Sentence Structure Review', 'Advanced Grammar: Review Struktur Kalimat', 40, false),
  ('b2-02', 'B2', 2, 'Third Conditional', 'Third Conditional', 40, true),
  ('b2-03', 'B2', 3, 'Mixed Conditionals', 'Mixed Conditionals', 40, true),
  ('b2-04', 'B2', 4, 'Advanced Passive Voice', 'Advanced Passive Voice', 40, true),
  ('b2-05', 'B2', 5, 'Complex Sentences: Relative Clauses', 'Kalimat Kompleks: Relative Clauses', 40, true),
  ('b2-06', 'B2', 6, 'Complex Sentences: Subordinating Conjunctions', 'Kalimat Kompleks: Kata Sambung', 40, true),
  ('b2-07', 'B2', 7, 'Argumentative Writing 1: Structuring an Essay', 'Argumentative Writing 1: Struktur Esai', 45, true),
  ('b2-08', 'B2', 8, 'Argumentative Writing 2: Evidence and Counterarguments', 'Argumentative Writing 2: Bukti dan Sanggahan', 45, true),
  ('b2-09', 'B2', 9, 'Formal Discussions 1: Meetings and Debates', 'Diskusi Formal 1: Rapat dan Debat', 40, true),
  ('b2-10', 'B2', 10, 'Formal Discussions 2: Negotiation Language', 'Diskusi Formal 2: Bahasa Negosiasi', 40, true),
  ('b2-11', 'B2', 11, 'Academic Vocabulary 1: Research and Study', 'Academic Vocabulary 1: Riset dan Studi', 40, true),
  ('b2-12', 'B2', 12, 'Academic Vocabulary 2: Data and Analysis', 'Academic Vocabulary 2: Data dan Analisis', 40, true),
  ('b2-13', 'B2', 13, 'Business English 1: Presentations', 'Business English 1: Presentasi', 40, true),
  ('b2-14', 'B2', 14, 'Business English 2: Emails and Reports', 'Business English 2: Email dan Laporan', 40, true),
  ('b2-15', 'B2', 15, 'Critical Reading 1: Identifying Arguments', 'Critical Reading 1: Mengidentifikasi Argumen', 45, true),
  ('b2-16', 'B2', 16, 'Critical Reading 2: Evaluating Evidence', 'Critical Reading 2: Menilai Bukti', 45, true),
  ('b2-17', 'B2', 17, 'Advanced Grammar: Participle Clauses', 'Advanced Grammar: Participle Clauses', 40, true),
  ('b2-18', 'B2', 18, 'Advanced Grammar: Nominalisation', 'Advanced Grammar: Nominalisation', 40, true),
  ('b2-19', 'B2', 19, 'B2 Review: Integrated Skills', 'Review B2: Keterampilan Terpadu', 45, true),
  ('b2-20', 'B2', 20, 'B2 Final Review: Real-World Tasks', 'Review Akhir B2: Tugas Dunia Nyata', 45, true),
  ('c1-01', 'C1', 1, 'Advanced Grammatical Structures', 'Advanced Grammatical Structures', 45, false),
  ('c1-02', 'C1', 2, 'Inversion 1: Negative Adverbials', 'Inversion 1: Negative Adverbials', 45, true),
  ('c1-03', 'C1', 3, 'Inversion 2: Conditional Inversion', 'Inversion 2: Conditional Inversion', 45, true),
  ('c1-04', 'C1', 4, 'Cleft Sentences: It-clefts and Wh-clefts', 'Cleft Sentences: It-clefts dan Wh-clefts', 45, true),
  ('c1-05', 'C1', 5, 'Advanced Collocations 1: Verb + Noun', 'Advanced Collocations 1: Verb + Noun', 40, true),
  ('c1-06', 'C1', 6, 'Advanced Collocations 2: Adjective + Noun', 'Advanced Collocations 2: Adjective + Noun', 40, true),
  ('c1-07', 'C1', 7, 'Idiomatic Expressions 1: Everyday Idioms', 'Idiomatic Expressions 1: Idiom Sehari-hari', 40, true),
  ('c1-08', 'C1', 8, 'Idiomatic Expressions 2: Business Idioms', 'Idiomatic Expressions 2: Idiom Bisnis', 40, true),
  ('c1-09', 'C1', 9, 'Academic Writing 1: Essays and Reports', 'Academic Writing 1: Esai dan Laporan', 45, true),
  ('c1-10', 'C1', 10, 'Academic Writing 2: Referencing and Hedging', 'Academic Writing 2: Referensi dan Hedging', 45, true),
  ('c1-11', 'C1', 11, 'Professional Presentations 1: Structure and Delivery', 'Presentasi Profesional 1: Struktur dan Penyampaian', 45, true),
  ('c1-12', 'C1', 12, 'Professional Presentations 2: Handling Questions', 'Presentasi Profesional 2: Menjawab Pertanyaan', 45, true),
  ('c1-13', 'C1', 13, 'Critical Analysis 1: Evaluating Texts', 'Critical Analysis 1: Menilai Teks', 45, true),
  ('c1-14', 'C1', 14, 'Critical Analysis 2: Building an Argument', 'Critical Analysis 2: Membangun Argumen', 45, true),
  ('c1-15', 'C1', 15, 'Advanced Listening 1: Lectures', 'Advanced Listening 1: Kuliah', 40, true),
  ('c1-16', 'C1', 16, 'Advanced Listening 2: Interviews and Discussions', 'Advanced Listening 2: Wawancara dan Diskusi', 40, true),
  ('c1-17', 'C1', 17, 'Formal and Informal Registers 1: Written English', 'Register Formal dan Informal 1: Bahasa Tulis', 40, true),
  ('c1-18', 'C1', 18, 'Formal and Informal Registers 2: Spoken English', 'Register Formal dan Informal 2: Bahasa Lisan', 40, true),
  ('c1-19', 'C1', 19, 'C1 Review: Integrated Skills', 'Review C1: Keterampilan Terpadu', 45, true),
  ('c1-20', 'C1', 20, 'C1 Final Review: Proficiency Tasks', 'Review Akhir C1: Tugas Proficiency', 45, true),
  ('c2-01', 'C2', 1, 'Nuanced Vocabulary', 'Nuanced Vocabulary (Kosakata Bernuansa)', 45, false),
  ('c2-02', 'C2', 2, 'Advanced Idioms and Expressions 1', 'Advanced Idioms and Expressions 1', 40, true),
  ('c2-03', 'C2', 3, 'Advanced Idioms and Expressions 2', 'Advanced Idioms and Expressions 2', 40, true),
  ('c2-04', 'C2', 4, 'Figurative Language: Metaphor and Simile', 'Figurative Language: Metafora dan Simile', 45, true),
  ('c2-05', 'C2', 5, 'Figurative Language: Irony and Understatement', 'Figurative Language: Ironi dan Understatement', 45, true),
  ('c2-06', 'C2', 6, 'Subtle Differences in Meaning 1: Near-synonyms', 'Perbedaan Makna Halus 1: Near-synonyms', 45, true),
  ('c2-07', 'C2', 7, 'Subtle Differences in Meaning 2: Connotation', 'Perbedaan Makna Halus 2: Konotasi', 45, true),
  ('c2-08', 'C2', 8, 'Complex Discourse: Cohesion and Coherence', 'Complex Discourse: Kohesi dan Koherensi', 45, true),
  ('c2-09', 'C2', 9, 'Rhetorical Techniques 1: Persuasion', 'Rhetorical Techniques 1: Persuasi', 45, true),
  ('c2-10', 'C2', 10, 'Rhetorical Techniques 2: Rhetorical Devices', 'Rhetorical Techniques 2: Perangkat Retorika', 45, true),
  ('c2-11', 'C2', 11, 'Native-Level Comprehension 1: Fast Speech', 'Native-Level Comprehension 1: Ucapan Cepat', 40, true),
  ('c2-12', 'C2', 12, 'Native-Level Comprehension 2: Accents and Dialects', 'Native-Level Comprehension 2: Aksen dan Dialek', 40, true),
  ('c2-13', 'C2', 13, 'Advanced Academic Writing 1: Research Papers', 'Advanced Academic Writing 1: Makalah Riset', 45, true),
  ('c2-14', 'C2', 14, 'Advanced Academic Writing 2: Critical Reviews', 'Advanced Academic Writing 2: Ulasan Kritis', 45, true),
  ('c2-15', 'C2', 15, 'Professional Communication 1: Negotiation', 'Professional Communication 1: Negosiasi', 45, true),
  ('c2-16', 'C2', 16, 'Professional Communication 2: Diplomacy and Tact', 'Professional Communication 2: Diplomasi dan Taktik', 45, true),
  ('c2-17', 'C2', 17, 'Cultural and Linguistic Nuances 1: Politeness', 'Cultural and Linguistic Nuances 1: Kesopanan', 45, true),
  ('c2-18', 'C2', 18, 'Cultural and Linguistic Nuances 2: Humour and Culture', 'Cultural and Linguistic Nuances 2: Humor dan Budaya', 45, true),
  ('c2-19', 'C2', 19, 'C2 Review: Mastery Tasks', 'Review C2: Tugas Penguasaan', 45, true),
  ('c2-20', 'C2', 20, 'C2 Final Review: Near-Native Fluency', 'Review Akhir C2: Kelancaran Mendekati Native', 45, true)
on conflict (id) do update set
  title = excluded.title,
  title_id = excluded.title_id,
  estimated_minutes = excluded.estimated_minutes,
  coming_soon = excluded.coming_soon;

-- ── Storage: bucket audio (opsional, untuk file MP3) ───────────────
-- Lewati bagian ini bila Storage belum diaktifkan di project Anda.
insert into storage.buckets (id, name, public) values ('audio', 'audio', true)
on conflict (id) do nothing;

drop policy if exists "audio_read_public" on storage.objects;
create policy "audio_read_public" on storage.objects
  for select using (bucket_id = 'audio');

drop policy if exists "audio_write_admin" on storage.objects;
create policy "audio_write_admin" on storage.objects
  for all using (bucket_id = 'audio' and public.is_admin())
  with check (bucket_id = 'audio' and public.is_admin());
