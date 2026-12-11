// ─── Pengaturan admin (disimpan di localStorage; di Supabase: tabel settings) ─

export interface AdminSettings {
  /** Nilai minimal lulus kuis/ujian (persen). Default 80. */
  passingGrade: number;
  /** Bila true, bab berikutnya terkunci sampai bab + kuis sebelumnya lulus. */
  lockingEnabled: boolean;
}

export const DEFAULT_SETTINGS: AdminSettings = {
  passingGrade: 80,
  lockingEnabled: true,
};

const KEY = "em-admin-settings";

export function loadSettings(): AdminSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AdminSettings>;
      return {
        passingGrade: typeof parsed.passingGrade === "number" ? parsed.passingGrade : 80,
        lockingEnabled: parsed.lockingEnabled !== false,
      };
    }
  } catch {
    /* abaikan */
  }
  return DEFAULT_SETTINGS;
}

export function saveSettings(settings: AdminSettings): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    /* abaikan */
  }
}
