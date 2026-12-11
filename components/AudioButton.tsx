"use client";

import { useEffect, useState } from "react";
import { loadSpeechSettings, speak, stopSpeaking, speechSupported } from "../lib/speech";
import { Volume2, Square } from "lucide-react";
import { cx } from "../lib/utils";

/**
 * Tombol audio Text-to-Speech (Web Speech API).
 * Klik untuk memutar, klik lagi untuk berhenti. Membaca pengaturan
 * aksen + kecepatan terbaru dari localStorage setiap kali ditekan.
 */
export function AudioButton({
  text,
  label = "Dengarkan",
  size = "md",
  className,
}: {
  text: string;
  label?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(speechSupported());
    return () => stopSpeaking();
  }, []);

  function handleClick() {
    if (!supported) return;
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    speak(text, loadSpeechSettings(), () => setSpeaking(false));
    setSpeaking(true);
  }

  if (!supported) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-slate-400" title="Browser Anda tidak mendukung Text-to-Speech">
        <Volume2 className="h-4 w-4" /> Audio tidak didukung
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={speaking ? "Berhenti" : label}
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full font-semibold transition",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
        speaking ? "bg-red-100 text-red-700 hover:bg-red-200" : "bg-brand-light text-brand-dark hover:bg-blue-100",
        className
      )}
    >
      {speaking ? <Square className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      {speaking ? "Berhenti" : label}
    </button>
  );
}
