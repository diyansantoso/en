// Bank kosakata dasar A1 sehari-hari untuk hafalan harian (spaced repetition).
// Urutan tema dari yang paling dasar ke yang lebih lanjut; urutan kata di
// dalam bank adalah urutan kata baru diperkenalkan setiap hari.

import { THEMES_PART1 } from "./part1";
import { THEMES_PART2 } from "./part2";
import { THEMES_PART3 } from "./part3";

export interface BankWord {
  /** ID stabil dari kata Inggris, mis. "good-morning". */
  id: string;
  en: string;
  idn: string;
  emoji: string;
  exampleEn: string;
  exampleId: string;
  themeId: string;
  themeName: string;
  /** Urutan global dalam bank (0 = paling dasar). */
  order: number;
}

export interface BankTheme {
  id: string;
  name: string;
  emoji: string;
  words: BankWord[];
}

function slug(en: string): string {
  return en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const RAW_THEMES = [...THEMES_PART1, ...THEMES_PART2, ...THEMES_PART3];

let orderCounter = 0;
export const WORD_THEMES: BankTheme[] = RAW_THEMES.map((theme) => ({
  id: theme.id,
  name: theme.name,
  emoji: theme.emoji,
  words: theme.words.map(([en, idn, emoji, exampleEn, exampleId]) => ({
    id: slug(en),
    en,
    idn,
    emoji,
    exampleEn,
    exampleId,
    themeId: theme.id,
    themeName: theme.name,
    order: orderCounter++,
  })),
}));

export const WORD_BANK: BankWord[] = WORD_THEMES.flatMap((t) => t.words);
export const WORD_BANK_IDS: string[] = WORD_BANK.map((w) => w.id);

const BY_ID = new Map(WORD_BANK.map((w) => [w.id, w]));
export function getBankWord(id: string): BankWord | undefined {
  return BY_ID.get(id);
}
