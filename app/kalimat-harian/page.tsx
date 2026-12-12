import type { Metadata } from "next";
import { SentenceDaily } from "../../components/SentenceDaily";

export const metadata: Metadata = {
  title: "Kalimat Harian — English Mastery",
  description:
    "Hafalkan kalimat percakapan Bahasa Inggris yang paling sering dipakai sehari-hari: pertanyaan, jawaban, pernyataan, dan ungkapan, dengan ulangan berjarak supaya tidak lupa.",
};

export default function KalimatHarianPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <SentenceDaily />
    </div>
  );
}
