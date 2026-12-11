"use client";

import { useEffect, useState } from "react";
import {
  ACCENT_LABELS,
  loadSpeechSettings,
  saveSpeechSettings,
  speechSupported,
  type Accent,
  type SpeechSettings,
} from "../lib/speech";
import { AlertTriangle, Volume2 } from "lucide-react";

/**
 * Pengaturan audio global: aksen (American/British) + kecepatan (0.75x/1x/1.25x).
 * Disimpan di localStorage dan dibaca ulang oleh AudioButton setiap kali ditekan.
 */
export function SpeechSettingsBar() {
  const [settings, setSettings] = useState<SpeechSettings>({ accent: "en-US", rate: 1 });
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSettings(loadSpeechSettings());
    setSupported(speechSupported());
  }, []);

  function update(next: SpeechSettings) {
    setSettings(next);
    saveSpeechSettings(next);
  }

  if (!supported) {
    return (
      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Browser Anda tidak mendukung Text-to-Speech (Web Speech API). Tombol audio tidak akan bersuara.
          Coba buka aplikasi ini di Google Chrome atau Microsoft Edge versi terbaru untuk memakai fitur audio.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-card">
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
        <Volume2 className="h-4 w-4 text-brand" /> Pengaturan Audio
      </span>
      <label className="flex items-center gap-2 text-sm text-slate-600">
        Aksen
        <select
          value={settings.accent}
          onChange={(e) => update({ ...settings, accent: e.target.value as Accent })}
          className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm font-medium text-navy-700 outline-none focus:border-brand"
        >
          {(Object.keys(ACCENT_LABELS) as Accent[]).map((a) => (
            <option key={a} value={a}>
              {ACCENT_LABELS[a]}
            </option>
          ))}
        </select>
      </label>
      <div className="flex items-center gap-1 text-sm">
        <span className="text-slate-600">Kecepatan</span>
        {[0.75, 1, 1.25].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => update({ ...settings, rate: r })}
            className={
              settings.rate === r
                ? "rounded-full bg-navy-700 px-3 py-1 text-xs font-bold text-white"
                : "rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200"
            }
          >
            {r}×
          </button>
        ))}
      </div>
    </div>
  );
}
