import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "../lib/auth";
import { ProgressProvider } from "../lib/progress";
import { AgePathProvider } from "../lib/agePath";
import { Navbar, Footer, DemoBanner, MobileBottomNav } from "../components/Navbar";

export const metadata: Metadata = {
  title: "English Mastery — Learn English A1 to C2",
  description:
    "Platform belajar Bahasa Inggris berbasis CEFR: dari A1 (Beginner) sampai C2 (Proficiency). Materi dwibahasa, audio, latihan interaktif, kuis, ujian akhir, dan sertifikat.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/pwa-icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/pwa-icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/pwa-icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { capable: true, title: "English Mastery", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#142B4A",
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
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}",
          }}
        />
        <AuthProvider>
          <ProgressProvider>
            <AgePathProvider>
              <DemoBanner />
              <Navbar />
              <main className="min-h-[70vh]">{children}</main>
              <div className="bg-navy-700 pb-[calc(6.5rem+env(safe-area-inset-bottom))] lg:bg-transparent lg:pb-0">
                <Footer />
              </div>
              <MobileBottomNav />
            </AgePathProvider>
          </ProgressProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
