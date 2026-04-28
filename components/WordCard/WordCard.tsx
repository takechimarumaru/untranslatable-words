import type { Word } from "@/types";

/**
 * Centered word block.
 * DESIGN.md §5 — vertically centered group:
 *   word_display → 14px gap → pronunciation_ja → 6px gap → language (italic)
 *   → 42px gap → meaning_one_line.
 *
 * Round 1.5 is purely static; the tap-to-detail transition (DESIGN.md §6)
 * arrives in Round 2 / 3.
 */
export function WordCard({ word }: { word: Word }) {
  return (
    <article
      className="flex w-full flex-col items-center text-center"
      style={{ paddingInline: 24 }}
    >
      <h1
        lang={word.language_code}
        className="leading-none"
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(38px, 11vw, 44px)",
          letterSpacing: "0.5px",
          color: "var(--color-text-primary)",
          fontWeight: 400,
        }}
      >
        {word.word_display}
      </h1>

      <div
        style={{
          marginTop: 14,
          fontSize: 12,
          letterSpacing: "2px",
          opacity: 0.7,
        }}
      >
        {word.pronunciation_ja}
      </div>

      <div
        className="italic"
        style={{
          marginTop: 6,
          fontSize: 10,
          opacity: 0.4,
        }}
      >
        {word.language}
      </div>

      <p
        style={{
          marginTop: 42,
          paddingInline: 24,
          fontSize: 11,
          lineHeight: 1.7,
          opacity: 0.55,
          fontFamily: "var(--font-serif-ja)",
        }}
      >
        {word.meaning_one_line}
      </p>
    </article>
  );
}
