import { chapter as a1_01 } from "./a1-01";
import { chapter as a1_02 } from "./a1-02";
import { chapter as a1_03 } from "./a1-03";
import { chapter as a1_04 } from "./a1-04";
import { chapter as a1_05 } from "./a1-05";
import { chapter as a1_06 } from "./a1-06";
import { chapter as a1_07 } from "./a1-07";
import { chapter as a1_08 } from "./a1-08";
import { chapter as a1_09 } from "./a1-09";
import { chapter as a1_10 } from "./a1-10";
import { chapter as a1_11 } from "./a1-11";
import { chapter as a1_12 } from "./a1-12";
import { chapter as a1_13 } from "./a1-13";
import { chapter as a1_14 } from "./a1-14";
import { chapter as a1_15 } from "./a1-15";
import { chapter as a1_16 } from "./a1-16";
import { chapter as a1_17 } from "./a1-17";
import { chapter as a1_18 } from "./a1-18";
import { chapter as a1_19 } from "./a1-19";
import { chapter as a1_20 } from "./a1-20";
import { chapter as a2_01 } from "./a2-01";
import { chapter as b1_01 } from "./b1-01";
import { chapter as b2_01 } from "./b2-01";
import { chapter as c1_01 } from "./c1-01";
import { chapter as c2_01 } from "./c2-01";
import type { Chapter, VocabItem } from "../../lib/types";

/** Seluruh bab yang sudah diterbitkan (25 bab: A1 lengkap + bab pertama A2–C2). */
export const ALL_CHAPTERS: Chapter[] = [
  a1_01, a1_02, a1_03, a1_04, a1_05, a1_06, a1_07, a1_08, a1_09, a1_10,
  a1_11, a1_12, a1_13, a1_14, a1_15, a1_16, a1_17, a1_18, a1_19, a1_20,
  a2_01, b1_01, b2_01, c1_01, c2_01,
];

export const CHAPTER_MAP: Record<string, Chapter> = Object.fromEntries(
  ALL_CHAPTERS.map((c) => [c.id, c])
);

export function getChapter(id: string): Chapter | undefined {
  return CHAPTER_MAP[id];
}

export function getPublishedChapters(level: string): Chapter[] {
  return ALL_CHAPTERS.filter((c) => c.level === level).sort((a, b) => a.number - b.number);
}

/** Seluruh kosakata dari bab yang terbit, beserta bab asalnya. */
export function getAllVocabulary(): { chapter: Chapter; item: VocabItem }[] {
  const out: { chapter: Chapter; item: VocabItem }[] = [];
  for (const ch of ALL_CHAPTERS) {
    for (const item of ch.vocabulary) out.push({ chapter: ch, item });
  }
  return out;
}
