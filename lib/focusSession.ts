"use client";

import { useEffect } from "react";

/**
 * Mode fokus sesi latihan (mockup kuis/hafalan pas layar HP):
 * selama sesi aktif, body diberi class `em-focus-session` sehingga di mobile
 * navbar besar, menu bawah melayang, banner, dan footer disembunyikan
 * (lihat globals.css). Class selalu dibersihkan saat sesi selesai/keluar
 * atau komponen dilepas, jadi tidak bocor antar halaman.
 */
export function useFocusSession(active: boolean) {
  useEffect(() => {
    if (!active) return;
    document.body.classList.add("em-focus-session");
    return () => {
      document.body.classList.remove("em-focus-session");
    };
  }, [active]);
}
