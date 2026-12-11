"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getSupabase, isSupabaseConfigured } from "./supabase";
import type { UserProfile } from "./types";

interface DemoUser extends UserProfile {
  password: string;
}

const USERS_KEY = "em-demo-users";
const SESSION_KEY = "em-demo-session";

const DEMO_ADMIN: DemoUser = {
  id: "demo-admin",
  name: "Admin English Mastery",
  email: "admin@englishmastery.id",
  password: "admin123",
  dailyTargetMinutes: 30,
  level: "A1",
  isAdmin: true,
  createdAt: new Date().toISOString(),
};

const DEMO_STUDENT: DemoUser = {
  id: "demo-student",
  name: "Siswa Demo",
  email: "siswa@demo.id",
  password: "demo123",
  dailyTargetMinutes: 30,
  level: "A1",
  isAdmin: false,
  createdAt: new Date().toISOString(),
};

function loadDemoUsers(): DemoUser[] {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (raw) return JSON.parse(raw) as DemoUser[];
  } catch {
    /* abaikan */
  }
  const seeded = [DEMO_ADMIN, DEMO_STUDENT];
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(seeded));
  } catch {
    /* abaikan */
  }
  return seeded;
}

function saveDemoUsers(users: DemoUser[]): void {
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    /* abaikan */
  }
}

function toProfile(u: DemoUser): UserProfile {
  const { password: _password, ...profile } = u;
  return profile;
}

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  /** true bila Supabase belum dikonfigurasi (mode demo, data di localStorage). */
  isDemo: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  /** Kirim tautan reset kata sandi ke email (mode Supabase saja). */
  requestPasswordReset: (email: string) => Promise<{ ok: boolean; error?: string }>;
  /** Atur kata sandi baru untuk sesi pemulihan (dari tautan email). */
  updatePassword: (password: string) => Promise<{ ok: boolean; error?: string }>;
  /** Ganti kata sandi dari halaman profil (verifikasi kata sandi lama dulu). */
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (patch: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const isDemo = !isSupabaseConfigured;

  // ── Muat sesi saat pertama kali dibuka ───────────────────────────────
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (isSupabaseConfigured) {
        const supabase = getSupabase();
        if (!supabase) {
          setLoading(false);
          return;
        }
        const { data } = await supabase.auth.getSession();
        const sessionUser = data.session?.user;
        if (sessionUser && !cancelled) {
          const profile = await fetchSupabaseProfile(sessionUser.id, sessionUser.email || "", sessionUser.user_metadata?.name as string | undefined);
          setUser(profile);
        }
        supabase.auth.onAuthStateChange(async (_event, session) => {
          if (cancelled) return;
          const u = session?.user;
          if (u) {
            const profile = await fetchSupabaseProfile(u.id, u.email || "", u.user_metadata?.name as string | undefined);
            setUser(profile);
          } else {
            setUser(null);
          }
        });
      } else {
        // Mode demo: sesi tersimpan di localStorage.
        try {
          const email = window.localStorage.getItem(SESSION_KEY);
          if (email) {
            const found = loadDemoUsers().find((u) => u.email === email);
            if (found) setUser(toProfile(found));
          }
        } catch {
          /* abaikan */
        }
      }
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [isSupabaseConfigured]);

  async function fetchSupabaseProfile(id: string, email: string, nameFromMeta?: string): Promise<UserProfile> {
    const supabase = getSupabase();
    if (supabase) {
      const { data } = await supabase.from("profiles").select("*").eq("id", id).single();
      if (data) {
        return {
          id: data.id,
          name: data.name,
          email: data.email,
          dailyTargetMinutes: data.daily_target_minutes ?? 30,
          level: data.active_level ?? "A1",
          isAdmin: Boolean(data.is_admin),
          createdAt: data.created_at,
        };
      }
      // Profil belum ada → buat dari metadata.
      const profile: UserProfile = {
        id,
        name: nameFromMeta || email.split("@")[0],
        email,
        dailyTargetMinutes: 30,
        level: "A1",
        isAdmin: false,
        createdAt: new Date().toISOString(),
      };
      await supabase.from("profiles").upsert({
        id,
        name: profile.name,
        email,
        daily_target_minutes: 30,
        active_level: "A1",
        is_admin: false,
      });
      return profile;
    }
    return { id, name: nameFromMeta || email, email, dailyTargetMinutes: 30, level: "A1", isAdmin: false, createdAt: new Date().toISOString() };
  }

  async function login(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    const cleanEmail = email.trim().toLowerCase();
    if (isSupabaseConfigured) {
      const supabase = getSupabase();
      if (!supabase) return { ok: false, error: "Supabase belum dikonfigurasi." };
      const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
      if (error) {
        if (/email not confirmed/i.test(error.message)) {
          return { ok: false, error: "Email belum dikonfirmasi. Buka inbox email kamu dan klik tautan konfirmasi dari Supabase, lalu masuk lagi." };
        }
        if (/rate limit/i.test(error.message)) {
          return { ok: false, error: "Terlalu banyak percobaan masuk. Tunggu beberapa menit, lalu coba lagi." };
        }
        return { ok: false, error: "Email atau kata sandi salah." };
      }
      const u = data.user;
      if (u) setUser(await fetchSupabaseProfile(u.id, u.email || cleanEmail, u.user_metadata?.name as string | undefined));
      return { ok: true };
    }
    const found = loadDemoUsers().find((u) => u.email === cleanEmail);
    if (!found || found.password !== password) {
      return { ok: false, error: "Email atau kata sandi salah. (Mode demo: coba siswa@demo.id / demo123 atau admin@englishmastery.id / admin123.)" };
    }
    try {
      window.localStorage.setItem(SESSION_KEY, cleanEmail);
    } catch {
      /* abaikan */
    }
    setUser(toProfile(found));
    return { ok: true };
  }

  async function register(name: string, email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    if (cleanName.length < 2) return { ok: false, error: "Nama minimal 2 karakter." };
    if (password.length < 6) return { ok: false, error: "Kata sandi minimal 6 karakter." };
    if (isSupabaseConfigured) {
      const supabase = getSupabase();
      if (!supabase) return { ok: false, error: "Supabase belum dikonfigurasi." };
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: { data: { name: cleanName } },
      });
      if (error) {
        if (/rate limit/i.test(error.message)) {
          return { ok: false, error: "Batas kirim email Supabase tercapai (terlalu banyak email konfirmasi terkirim jam ini). Tunggu sekitar 1 jam, lalu daftar lagi." };
        }
        if (/already registered/i.test(error.message)) {
          return { ok: false, error: "Email sudah terdaftar. Silakan masuk, atau gunakan Lupa Kata Sandi." };
        }
        return { ok: false, error: error.message };
      }
      const u = data.user;
      if (u) {
        setUser(await fetchSupabaseProfile(u.id, u.email || cleanEmail, cleanName));
        return { ok: true };
      }
      return { ok: false, error: "Pendaftaran gagal. Periksa email Anda untuk konfirmasi." };
    }
    const users = loadDemoUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: "Email sudah terdaftar. Silakan masuk." };
    }
    const created: DemoUser = {
      id: `demo-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      password,
      dailyTargetMinutes: 30,
      level: "A1",
      isAdmin: false,
      createdAt: new Date().toISOString(),
    };
    users.push(created);
    saveDemoUsers(users);
    try {
      window.localStorage.setItem(SESSION_KEY, cleanEmail);
    } catch {
      /* abaikan */
    }
    setUser(toProfile(created));
    return { ok: true };
  }

  async function requestPasswordReset(email: string): Promise<{ ok: boolean; error?: string }> {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return { ok: false, error: "Isi email kamu dulu." };
    if (isSupabaseConfigured) {
      const supabase = getSupabase();
      if (!supabase) return { ok: false, error: "Supabase belum dikonfigurasi." };
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });
      if (error) {
        if (/rate limit/i.test(error.message)) {
          return { ok: false, error: "Terlalu banyak email terkirim dalam waktu singkat (batas layanan email Supabase). Tunggu sekitar 1 jam, lalu coba sekali lagi." };
        }
        return { ok: false, error: `Gagal mengirim tautan reset: ${error.message}` };
      }
      return { ok: true };
    }
    return {
      ok: false,
      error: "Reset kata sandi lewat email hanya tersedia di mode Supabase. Di mode demo, akun contoh: siswa@demo.id / demo123 dan admin@englishmastery.id / admin123.",
    };
  }

  async function updatePassword(password: string): Promise<{ ok: boolean; error?: string }> {
    if (password.length < 6) return { ok: false, error: "Kata sandi minimal 6 karakter." };
    if (isSupabaseConfigured) {
      const supabase = getSupabase();
      if (!supabase) return { ok: false, error: "Supabase belum dikonfigurasi." };
      const { error } = await supabase.auth.updateUser({ password });
      if (error) return { ok: false, error: "Gagal memperbarui kata sandi. Tautan mungkin sudah kedaluwarsa — minta tautan baru." };
      return { ok: true };
    }
    return { ok: false, error: "Atur kata sandi baru hanya tersedia di mode Supabase." };
  }

  async function changePassword(currentPassword: string, newPassword: string): Promise<{ ok: boolean; error?: string }> {
    if (!user) return { ok: false, error: "Kamu belum masuk." };
    if (newPassword.length < 6) return { ok: false, error: "Kata sandi baru minimal 6 karakter." };
    if (newPassword === currentPassword) return { ok: false, error: "Kata sandi baru harus berbeda dari kata sandi lama." };
    if (isSupabaseConfigured) {
      const supabase = getSupabase();
      if (!supabase) return { ok: false, error: "Supabase belum dikonfigurasi." };
      // Verifikasi kata sandi lama dulu.
      const { error: verifyError } = await supabase.auth.signInWithPassword({ email: user.email, password: currentPassword });
      if (verifyError) return { ok: false, error: "Kata sandi lama salah." };
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) return { ok: false, error: `Gagal mengganti kata sandi: ${error.message}` };
      return { ok: true };
    }
    // Mode demo: perbarui kata sandi akun demo di localStorage.
    const users = loadDemoUsers();
    const me = users.find((u) => u.id === user.id);
    if (!me || me.password !== currentPassword) return { ok: false, error: "Kata sandi lama salah." };
    saveDemoUsers(users.map((u) => (u.id === user.id ? { ...u, password: newPassword } : u)));
    return { ok: true };
  }

  async function logout(): Promise<void> {
    if (isSupabaseConfigured) {
      const supabase = getSupabase();
      if (supabase) await supabase.auth.signOut();
    } else {
      try {
        window.localStorage.removeItem(SESSION_KEY);
      } catch {
        /* abaikan */
      }
    }
    setUser(null);
  }

  async function updateProfile(patch: Partial<UserProfile>): Promise<void> {
    if (!user) return;
    const next: UserProfile = { ...user, ...patch };
    if (isSupabaseConfigured) {
      const supabase = getSupabase();
      if (supabase) {
        await supabase.from("profiles").update({
          name: next.name,
          daily_target_minutes: next.dailyTargetMinutes,
          active_level: next.level,
        }).eq("id", user.id);
      }
    } else {
      const users = loadDemoUsers().map((u) => (u.id === user.id ? { ...u, ...patch } : u));
      saveDemoUsers(users);
    }
    setUser(next);
  }

  return (
    <AuthContext.Provider value={{ user, loading, isDemo, login, register, requestPasswordReset, updatePassword, changePassword, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam <AuthProvider>.");
  return ctx;
}
