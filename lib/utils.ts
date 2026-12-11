/** Acak array (Fisher–Yates), mengembalikan array baru. */
export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** ID acak pendek (huruf + angka). */
export function uid(length = 6): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

/** Nomor sertifikat unik, contoh: EM-2026-A1-7K2Q9X */
export function certificateNumber(level: string): string {
  const year = new Date().getFullYear();
  return `EM-${year}-${level}-${uid(6)}`;
}

/** Tanggal hari ini dalam format YYYY-MM-DD (waktu lokal). */
export function todayKey(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function formatDateId(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export function formatDateTimeId(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) +
    " " + d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

/** Gabungkan class CSS, abaikan nilai falsy. */
export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

/** Normalisasi jawaban teks untuk perbandingan (huruf kecil, tanpa tanda baca akhir, spasi tunggal). */
export function normalizeAnswer(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/, "")
    .replace(/\s+/g, " ");
}

/** Bandingkan jawaban pengguna dengan kunci (toleran huruf besar/kecil dan spasi). */
export function answersMatch(user: string, correct: string): boolean {
  return normalizeAnswer(user) === normalizeAnswer(correct);
}
