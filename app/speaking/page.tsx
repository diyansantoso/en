"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LEVELS } from "../../data/curriculum";
import { ALL_CHAPTERS } from "../../data/chapters";
import { AudioButton } from "../../components/AudioButton";
import { SpeechSettingsBar } from "../../components/SpeechSettingsBar";
import { SectionTitle } from "../../components/ui";
import { AlertTriangle, Mic, Play, RotateCcw, Square } from "lucide-react";
import { normalizeAnswer } from "../../lib/utils";
import { useFocusSession } from "../../lib/focusSession";

interface RecognitionResult {
  transcript: string;
  supported: boolean;
}

export default function SpeakingPage() {
  const [level, setLevel] = useState<string>("A1");
  const [chapterId, setChapterId] = useState<string>(ALL_CHAPTERS.find((c) => c.level === "A1")?.id || "");
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recognition, setRecognition] = useState<RecognitionResult | null>(null);
  const [listening, setListening] = useState(false);
  const [recSupported, setRecSupported] = useState(true);
  useFocusSession(recording || listening);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const chapters = useMemo(() => ALL_CHAPTERS.filter((c) => c.level === level), [level]);
  const chapter = chapters.find((c) => c.id === chapterId) || chapters[0];
  const sentences = useMemo(() => {
    if (!chapter) return [];
    const fromExamples = chapter.examples.map((e) => e.en);
    const fromDialogue = chapter.dialogue.map((l) => l.text);
    return [...fromExamples, ...fromDialogue];
  }, [chapter]);
  const target = sentences[Math.min(sentenceIndex, Math.max(0, sentences.length - 1))] || "";

  useEffect(() => {
    const SR = (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;
    setRecSupported(Boolean(SR));
  }, []);

  useEffect(() => {
    setSentenceIndex(0);
    setAudioUrl(null);
    setRecognition(null);
  }, [chapterId]);

  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      setRecording(true);
    } catch {
      alert("Tidak bisa mengakses mikrofon. Izinkan akses mikrofon di browser Anda, lalu coba lagi.");
    }
  }

  function stopRecording() {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  }

  function startRecognition() {
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);
    setRecognition(null);
    rec.onresult = (event: { results: { transcript: string }[][] }) => {
      const transcript = event.results[0][0].transcript;
      setRecognition({ transcript, supported: true });
      setListening(false);
    };
    rec.onerror = () => {
      setListening(false);
      setRecognition({ transcript: "", supported: true });
    };
    rec.onend = () => setListening(false);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  }

  const matchedWords = useMemo(() => {
    if (!recognition?.transcript || !target) return null;
    const targetWords = normalizeAnswer(target).split(" ");
    const heard = new Set(normalizeAnswer(recognition.transcript).split(" "));
    const matched = targetWords.filter((w) => heard.has(w));
    return { matched: matched.length, total: targetWords.length };
  }, [recognition, target]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-8">
      <SectionTitle
        title="Speaking Practice — Latihan Berbicara"
        subtitle="Baca kalimatnya, dengarkan contohnya, rekam suaramu, lalu putar ulang dan bandingkan."
      />

      <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800">
        <p className="flex items-start gap-2">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <strong>Jujur soal penilaian:</strong> aplikasi ini <strong>tidak menilai skor atau akurasi pengucapanmu</strong> —
            tidak ada sistem evaluasi suara di sini. Transkrip di bawah ini hanya perkiraan pengenalan suara browser
            (SpeechRecognition) sebagai bahan banding, bukan nilai. Cara terbaik menilai pengucapanmu adalah membandingkan
            rekamanmu dengan audio contoh dan mengulanginya.
          </span>
        </p>
      </div>

      <div className="mb-5">
        <SpeechSettingsBar />
      </div>

      <div className="mb-5 flex flex-wrap gap-3">
        <select
          value={level}
          onChange={(e) => {
            setLevel(e.target.value);
            const first = ALL_CHAPTERS.find((c) => c.level === e.target.value);
            if (first) setChapterId(first.id);
          }}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-navy-700 outline-none focus:border-brand"
        >
          {LEVELS.map((l) => (
            <option key={l.code} value={l.code}>{l.code} — {l.name}</option>
          ))}
        </select>
        <select
          value={chapter?.id || ""}
          onChange={(e) => setChapterId(e.target.value)}
          className="min-w-[16rem] flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-navy-700 outline-none focus:border-brand"
        >
          {chapters.map((c) => (
            <option key={c.id} value={c.id}>Bab {c.number}: {c.title}</option>
          ))}
        </select>
      </div>

      {chapter && sentences.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-card">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Kalimat {Math.min(sentenceIndex + 1, sentences.length)} dari {sentences.length} · Bab {chapter.number} Level {chapter.level}
          </p>
          <p className="mt-3 text-2xl font-bold leading-snug text-navy-700">“{target}”</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <AudioButton text={target} label="Dengarkan Contoh" />
            <button
              type="button"
              onClick={() => setSentenceIndex((i) => (i - 1 + sentences.length) % sentences.length)}
              className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              ← Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => setSentenceIndex((i) => (i + 1) % sentences.length)}
              className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              Berikutnya →
            </button>
          </div>
        </div>
      )}

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {/* Rekam suara */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <h3 className="flex items-center gap-2 font-bold text-navy-700">
            <Mic className="h-5 w-5 text-brand" /> Rekam Suaramu
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Baca kalimat di atas dengan lantang sambil merekam. Putar ulang rekamanmu dan bandingkan dengan contoh.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {!recording ? (
              <button
                type="button"
                onClick={() => void startRecording()}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                <Mic className="h-4 w-4" /> Mulai Rekam
              </button>
            ) : (
              <button
                type="button"
                onClick={stopRecording}
                className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-600"
              >
                <Square className="h-4 w-4" /> Berhenti & Simpan
              </button>
            )}
            {audioUrl && (
              <button
                type="button"
                onClick={() => setAudioUrl(null)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                <RotateCcw className="h-4 w-4" /> Hapus Rekaman
              </button>
            )}
          </div>
          {recording && (
            <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-red-600">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-600" /> Merekam… baca kalimatnya sekarang.
            </p>
          )}
          {audioUrl && (
            <div className="mt-4">
              <p className="mb-2 text-sm font-semibold text-navy-700">Rekamanmu:</p>
              <audio controls src={audioUrl} className="w-full" />
            </div>
          )}
        </div>

        {/* Pengenalan suara */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <h3 className="flex items-center gap-2 font-bold text-navy-700">
            <Play className="h-5 w-5 text-brand" /> Bandingkan dengan Transkrip
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Ucapkan kalimatnya — browser akan menuliskan apa yang ia dengar. Bandingkan dengan kalimat target.
          </p>
          {!recSupported ? (
            <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Browser Anda tidak mendukung pengenalan suara (SpeechRecognition). Coba Google Chrome di desktop untuk fitur ini.
              Rekam suara tetap bisa dipakai.
            </p>
          ) : (
            <>
              <button
                type="button"
                onClick={startRecognition}
                disabled={listening}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-50"
              >
                <Mic className="h-4 w-4" /> {listening ? "Mendengarkan…" : "Ucapkan & Transkrip"}
              </button>
              {listening && (
                <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-brand">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand" /> Bicara sekarang…
                </p>
              )}
              {recognition && (
                <div className="mt-4 space-y-2 text-sm">
                  <p>
                    <strong className="text-navy-700">Yang browser dengar:</strong>{" "}
                    <span className="italic text-slate-700">“{recognition.transcript || "(tidak ada yang tertangkap)"}”</span>
                  </p>
                  {matchedWords && (
                    <p className="text-slate-600">
                      Kata yang cocok dengan kalimat target:{" "}
                      <strong className="text-navy-700">{matchedWords.matched} dari {matchedWords.total}</strong>.
                    </p>
                  )}
                  <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-500">
                    Ini hanya perkiraan pengenalan suara browser — bukan penilaian pengucapan atau skor.
                    Kata yang tidak tertangkap bisa karena aksen, kebisingan, atau keterbatasan browser.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Tipe minimal untuk SpeechRecognition (tidak ada di lib DOM standar).
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: { transcript: string }[][] }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}
