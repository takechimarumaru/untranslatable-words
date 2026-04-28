export const CATEGORIES = ["emotion", "nature", "between_people", "living"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Word = {
  id: string;
  word: string;
  word_display: string;
  pronunciation_ipa: string | null;
  pronunciation_ja: string;
  language: string;
  language_en: string;
  language_code: string;
  region: string;
  origin_country: string;
  origin_coords: [number, number];
  category: Category;
  meaning_short: string;
  meaning_one_line: string;
  meaning_long: string;
  japanese_note: string;
  tags: string[];
};
