// Indeks versi anak bab A1 (kelas 4–6 SD). Bab A1 terbit yang belum ada
// di peta ini berarti versi anaknya belum dibuat — tampilkan catatan jujur
// "versi anak segera hadir", jangan pura-pura ada.
import type { KidsChapter } from "../../lib/types";

import { kidsChapter as k01 } from "./a1-01";
import { kidsChapter as k02 } from "./a1-02";
import { kidsChapter as k03 } from "./a1-03";
import { kidsChapter as k04 } from "./a1-04";
import { kidsChapter as k05 } from "./a1-05";
import { kidsChapter as k06 } from "./a1-06";
import { kidsChapter as k07 } from "./a1-07";
import { kidsChapter as k08 } from "./a1-08";
import { kidsChapter as k09 } from "./a1-09";
import { kidsChapter as k10 } from "./a1-10";
import { kidsChapter as k11 } from "./a1-11";
import { kidsChapter as k12 } from "./a1-12";
import { kidsChapter as k13 } from "./a1-13";
import { kidsChapter as k14 } from "./a1-14";
import { kidsChapter as k15 } from "./a1-15";
import { kidsChapter as k16 } from "./a1-16";
import { kidsChapter as k17 } from "./a1-17";
import { kidsChapter as k18 } from "./a1-18";
import { kidsChapter as k19 } from "./a1-19";
import { kidsChapter as k20 } from "./a1-20";

export const KIDS_CHAPTERS: Record<string, KidsChapter> = Object.fromEntries(
  [k01, k02, k03, k04, k05, k06, k07, k08, k09, k10, k11, k12, k13, k14, k15, k16, k17, k18, k19, k20].map((k) => [k.chapterId, k])
);

export function getKidsChapter(chapterId: string): KidsChapter | undefined {
  return KIDS_CHAPTERS[chapterId];
}

export function hasKidsVersion(chapterId: string): boolean {
  return chapterId in KIDS_CHAPTERS;
}
