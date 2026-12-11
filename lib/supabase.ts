import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

/**
 * true bila kredensial Supabase yang valid sudah diisi di .env.local.
 * Bila false, aplikasi berjalan dalam MODE DEMO (auth + progres di localStorage)
 * dan menampilkan pemberitahuan yang jelas di UI.
 */
export const isSupabaseConfigured: boolean = Boolean(
  SUPABASE_URL &&
    SUPABASE_URL.startsWith("http") &&
    !SUPABASE_URL.includes("your-project-ref") &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_ANON_KEY.includes("your-anon")
);

let client: SupabaseClient | null = null;

/** Mengembalikan Supabase client, atau null bila mode demo. */
export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return client;
}
