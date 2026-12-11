// ─── Web Speech API (Text-to-Speech) ────────────────────────────────────────

export type Accent = "en-US" | "en-GB";

export interface SpeechSettings {
  accent: Accent;
  rate: number; // 0.75 | 1 | 1.25
}

const SETTINGS_KEY = "em-speech-settings";

export const ACCENT_LABELS: Record<Accent, string> = {
  "en-US": "American English",
  "en-GB": "British English",
};

export function loadSpeechSettings(): SpeechSettings {
  if (typeof window === "undefined") return { accent: "en-US", rate: 1 };
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SpeechSettings>;
      return {
        accent: parsed.accent === "en-GB" ? "en-GB" : "en-US",
        rate: [0.75, 1, 1.25].includes(Number(parsed.rate)) ? Number(parsed.rate) : 1,
      };
    }
  } catch {
    /* abaikan */
  }
  return { accent: "en-US", rate: 1 };
}

export function saveSpeechSettings(settings: SpeechSettings): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    /* abaikan */
  }
}

export function speechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function pickVoice(lang: Accent): SpeechSynthesisVoice | null {
  if (!speechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => v.lang === lang) || voices.find((v) => v.lang.startsWith(lang.slice(0, 2))) || null;
}

export function speak(text: string, settings: SpeechSettings, onEnd?: () => void): void {
  if (!speechSupported()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = settings.accent;
  utterance.rate = settings.rate;
  const voice = pickVoice(settings.accent);
  if (voice) utterance.voice = voice;
  if (onEnd) utterance.onend = onEnd;
  utterance.onerror = () => {
    if (onEnd) onEnd();
  };
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (speechSupported()) window.speechSynthesis.cancel();
}

export function isSpeaking(): boolean {
  return speechSupported() && window.speechSynthesis.speaking;
}
