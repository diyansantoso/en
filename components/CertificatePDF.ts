import { jsPDF } from "jspdf";
import { formatDateId } from "../lib/utils";
import type { CertificateData } from "../lib/types";

/** Mengunduh sertifikat level sebagai file PDF (dibuat di browser). */
export function downloadCertificatePDF(cert: CertificateData): void {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const W = 297;
  const H = 210;

  // Bingkai
  doc.setDrawColor(20, 43, 74);
  doc.setLineWidth(2);
  doc.rect(8, 8, W - 16, H - 16);
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(0.6);
  doc.rect(11, 11, W - 22, H - 22);

  // Kop
  doc.setTextColor(20, 43, 74);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("ENGLISH MASTERY", W / 2, 30, { align: "center" });
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text("Learn English A1 to C2  ·  CEFR-Based English Learning Platform", W / 2, 37, { align: "center" });

  // Judul
  doc.setTextColor(20, 43, 74);
  doc.setFontSize(30);
  doc.text("Certificate of Completion", W / 2, 58, { align: "center" });

  doc.setFontSize(12);
  doc.setTextColor(100, 116, 139);
  doc.text("This certificate is proudly presented to", W / 2, 74, { align: "center" });

  // Nama
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.setTextColor(37, 99, 235);
  doc.text(cert.userName, W / 2, 92, { align: "center" });

  // Isi
  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  doc.setTextColor(51, 65, 85);
  doc.text(`for successfully completing the English course at CEFR level ${cert.level}`, W / 2, 108, { align: "center" });
  doc.text(`with a final examination score of ${cert.score}%.`, W / 2, 117, { align: "center" });

  // Garis + tanggal + nomor
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(0.5);
  doc.line(W / 2 - 40, 138, W / 2 + 40, 138);
  doc.setFontSize(11);
  doc.setTextColor(100, 116, 139);
  doc.text(`Issued on ${formatDateId(cert.date)}`, W / 2, 146, { align: "center" });
  doc.setFont("helvetica", "bold");
  doc.setTextColor(20, 43, 74);
  doc.text(`Certificate No: ${cert.id}`, W / 2, 155, { align: "center" });

  // Keterangan penting
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text(
    "This is an internal course completion certificate issued by English Mastery. It is NOT an official CEFR certification.",
    W / 2,
    172,
    { align: "center" }
  );
  doc.text(
    "Sertifikat ini adalah sertifikat penyelesaian kursus internal English Mastery, BUKAN sertifikasi resmi CEFR.",
    W / 2,
    178,
    { align: "center" }
  );

  doc.save(`Sertifikat-English-Mastery-${cert.level}-${cert.id}.pdf`);
}
