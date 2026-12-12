import type { Metadata } from "next";
import { AgePathPicker } from "../../components/AgePathPicker";

export const metadata: Metadata = {
  title: "Pilih Jalur Sesuai Umur — English Mastery",
  description:
    "Belajar Bahasa Inggris sesuai umur: Anak 7–9 tahun, Anak 10–12 tahun (kelas 4–6 SD), Remaja 13–17 tahun, dan Dewasa 18+ dengan level CEFR A1–C2.",
};

export default function JalurPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <h1 className="text-center text-2xl font-extrabold text-navy-700 sm:text-4xl">
        Belajar Sesuai Umurmu
      </h1>
      <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-slate-500">
        Cara belajar anak SD, remaja, dan orang dewasa itu berbeda. Pilih jalur yang sesuai
        umur — materinya, topiknya, dan tampilannya menyesuaikan. Pilihanmu tersimpan dan
        bisa diganti kapan pun.
      </p>
      <div className="mt-9">
        <AgePathPicker />
      </div>
      <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-slate-400">
        Orang tua atau guru mendampingi anak? Jalur Anak 7–9 dan Anak 10–12 bisa langsung
        dimainkan tanpa akun. Untuk menyimpan progres bab dan sertifikat, buat akun gratis.
      </p>
    </div>
  );
}
