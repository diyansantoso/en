import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * Reset kata sandi member oleh admin.
 *
 * Keamanan:
 * - SUPABASE_SERVICE_ROLE_KEY hanya dibaca di server (tanpa awalan
 *   NEXT_PUBLIC_), jadi tidak pernah terkirim ke browser.
 * - Pemanggil wajib mengirim token sesi loginnya; server memverifikasi
 *   identitas pemanggil dan memastikan profiles.is_admin = true sebelum
 *   mengubah kata sandi siapa pun.
 */
export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !anonKey) {
    return NextResponse.json({ error: "Supabase belum dikonfigurasi." }, { status: 500 });
  }
  if (!serviceKey) {
    return NextResponse.json(
      {
        error:
          "SUPABASE_SERVICE_ROLE_KEY belum diatur. Tambahkan di Vercel (Settings → Environment Variables) dengan nilai service_role key dari Supabase (Settings → API), lalu redeploy.",
      },
      { status: 500 }
    );
  }

  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
  if (!token) {
    return NextResponse.json({ error: "Tidak ada sesi login. Masuk ulang sebagai admin." }, { status: 401 });
  }

  const body = (await req.json().catch(() => null)) as { userId?: string; newPassword?: string } | null;
  const userId = body?.userId;
  const newPassword = body?.newPassword;
  if (!userId || !newPassword || newPassword.length < 6) {
    return NextResponse.json({ error: "Data tidak lengkap (kata sandi minimal 6 karakter)." }, { status: 400 });
  }

  // Identifikasi pemanggil dari token sesinya.
  const callerClient = createClient(url, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: callerData, error: callerError } = await callerClient.auth.getUser();
  if (callerError || !callerData.user) {
    return NextResponse.json({ error: "Sesi tidak valid. Masuk ulang sebagai admin." }, { status: 401 });
  }

  const adminClient = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Pemanggil harus admin.
  const { data: profile } = await adminClient
    .from("profiles")
    .select("is_admin")
    .eq("id", callerData.user.id)
    .single();
  if (!profile?.is_admin) {
    return NextResponse.json({ error: "Hanya admin yang bisa mereset kata sandi member." }, { status: 403 });
  }

  const { error } = await adminClient.auth.admin.updateUserById(userId, { password: newPassword });
  if (error) {
    return NextResponse.json({ error: `Gagal mereset kata sandi: ${error.message}` }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
