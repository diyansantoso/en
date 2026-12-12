import type { Metadata } from "next";
import { VocabDaily } from "../../components/VocabDaily";

export const metadata: Metadata = {
  title: "Hafalan Kosakata Harian — English Mastery",
  description:
    "Hafalkan kosakata Bahasa Inggris dasar setiap hari: kata baru ditambah ulangan berjarak supaya tidak lupa. Cocok untuk anak SD, remaja, dan dewasa.",
};

export default function KosakataPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <VocabDaily />
    </div>
  );
}
