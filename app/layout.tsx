import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "../lib/auth";
import { ProgressProvider } from "../lib/progress";
import { AgePathProvider } from "../lib/agePath";
import { Navbar, Footer, DemoBanner } from "../components/Navbar";

export const metadata: Metadata = {
  title: "English Mastery — Learn English A1 to C2",
  description:
    "Platform belajar Bahasa Inggris berbasis CEFR: dari A1 (Beginner) sampai C2 (Proficiency). Materi dwibahasa, audio, latihan interaktif, kuis, ujian akhir, dan sertifikat.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>
          <ProgressProvider>
            <AgePathProvider>
              <DemoBanner />
              <Navbar />
              <main className="min-h-[70vh]">{children}</main>
              <Footer />
            </AgePathProvider>
          </ProgressProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
