"use client";

import Link from "next/link";
import { Award, Download, Lock } from "lucide-react";
import { LEVELS, getChaptersOfLevel } from "../../data/curriculum";
import { useProgress } from "../../lib/progress";
import { useAllEffectiveChapters } from "../../lib/adminOverrides";
import { isExamUnlocked } from "../../lib/locking";
import { downloadCertificatePDF } from "../../components/CertificatePDF";
import { Card, CardBody, CardHeader, Badge, SectionTitle } from "../../components/ui";
import { formatDateId } from "../../lib/utils";

export default function CertificatesPage() {
  const { state } = useProgress();
  const allChapters = useAllEffectiveChapters();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <SectionTitle
        title="Certificate Page — Sertifikat Saya"
        subtitle="Sertifikat diterbitkan setelah seluruh bab dan ujian akhir suatu level lulus (nilai minimal 80%)."
      />

      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800">
        <strong>Penting:</strong> Sertifikat English Mastery adalah sertifikat penyelesaian kursus internal dan{" "}
        <strong>bukan sertifikasi resmi CEFR</strong>. Sertifikat ini membuktikan kamu menyelesaikan kursus di platform ini,
        bukan sertifikasi bahasa resmi.
      </div>

      {state.certificates.length > 0 && (
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          {state.certificates.map((cert) => (
            <Card key={cert.id}>
              <CardBody className="flex items-start justify-between gap-3">
                <div>
                  <p className="flex items-center gap-2 text-lg font-extrabold text-navy-700">
                    <Award className="h-6 w-6 text-amber-500" /> Sertifikat Level {cert.level}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">Atas nama: <strong className="text-slate-700">{cert.userName}</strong></p>
                  <p className="text-sm text-slate-500">Diterbitkan: {formatDateId(cert.date)} · Nilai ujian: {cert.score}%</p>
                  <p className="mt-1 font-mono text-xs text-slate-400">No: {cert.id}</p>
                </div>
                <button
                  type="button"
                  onClick={() => downloadCertificatePDF(cert)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-navy-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600"
                >
                  <Download className="h-4 w-4" /> PDF
                </button>
              </CardBody>
            </Card>
          ))}
        </div>
      )}

      <Card>
        <CardHeader title="Syarat Sertifikat per Level" subtitle="Pantau progresmu menuju sertifikat" />
        <CardBody className="space-y-3">
          {LEVELS.map((level) => {
            const chapters = allChapters.filter((c) => c.level === level.code);
            const published = chapters.filter((c) => !c.comingSoon);
            const done = chapters.filter((c) => state.completedChapters[c.id]).length;
            const cert = state.certificates.find((c) => c.level === level.code);
            const examPassed = state.attempts.some((a) => a.kind === "exam" && a.level === level.code && a.passed);
            const examReady = published.length === chapters.length;
            return (
              <div key={level.code} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 px-4 py-3">
                <div>
                  <p className="font-bold text-navy-700">
                    Level {level.code} — {level.name} ({level.nameId})
                  </p>
                  <p className="text-sm text-slate-500">
                    {done}/{published.length} bab selesai
                    {examReady ? (examPassed ? " · Ujian akhir lulus" : isExamUnlocked(level.code, state, chapters) ? " · Ujian akhir terbuka — belum lulus" : " · Ujian akhir terkunci") : " · Ujian akhir segera hadir (bab belum lengkap)"}
                  </p>
                </div>
                {cert ? (
                  <Badge color="#059669">Sertifikat diraih</Badge>
                ) : examReady && isExamUnlocked(level.code, state, chapters) ? (
                  <Link
                    href={`/exam/${level.code}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-dark"
                  >
                    <Award className="h-4 w-4" /> Ikuti Ujian Akhir
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400">
                    <Lock className="h-4 w-4" /> Belum memenuhi syarat
                  </span>
                )}
              </div>
            );
          })}
        </CardBody>
      </Card>

      {state.certificates.length === 0 && (
        <p className="mt-6 text-center text-sm text-slate-500">
          Kamu belum memiliki sertifikat. Selesaikan Level A1 dan lulus ujian akhirnya untuk mendapatkan sertifikat pertamamu!
        </p>
      )}
    </div>
  );
}
