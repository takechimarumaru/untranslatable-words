import type { Word } from "@/types";
import { HudMarkers } from "./HudMarkers";

function formatCoords([lat, lon]: [number, number]): string {
  const ns = lat >= 0 ? "N" : "S";
  const ew = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(1)}°${ns}·${Math.abs(lon).toFixed(1)}°${ew}`;
}

/**
 * Renders the japanese_note with text inside 「」 quotes drawn in
 * --text-secondary so the cited phrase stands out from the surrounding prose.
 * DESIGN.md §4: 引用部は --text-secondary に色変え。
 */
function JapaneseNote({ note }: { note: string }) {
  const parts = note.split(/(「[^」]*」)/g);
  return (
    <p
      style={{
        fontFamily: "var(--font-serif-jp)",
        fontSize: 13,
        lineHeight: 1.8,
        color: "var(--text-primary)",
        fontWeight: 400,
      }}
    >
      {parts.map((part, i) =>
        part.startsWith("「") ? (
          <span key={i} style={{ color: "var(--text-secondary)" }}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  );
}

export function CardBack({ word }: { word: Word }) {
  return (
    <div
      className="flip-face absolute inset-0 bevel-out flex flex-col px-6 py-5"
      style={{
        backgroundColor: "var(--card-bg)",
        transform: "rotateY(180deg)",
      }}
    >
      <HudMarkers />

      {/* Header: word small + language/category meta */}
      <div className="flex items-baseline justify-between">
        <h2
          className="leading-none"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 20,
            color: "var(--text-primary)",
            fontWeight: 400,
          }}
        >
          {word.word_display}
        </h2>
        <span
          className="font-mono"
          style={{
            fontSize: 10,
            color: "var(--text-secondary)",
            opacity: 0.7,
          }}
        >
          {word.language_code} · {word.category}
        </span>
      </div>

      <div
        className="my-3"
        style={{
          height: 0.5,
          backgroundColor: "var(--window-border)",
          opacity: 0.5,
        }}
        aria-hidden="true"
      />

      {/* Body: meaning_short + japanese_note */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto">
        <p
          style={{
            fontFamily: "var(--font-serif-jp)",
            fontSize: 14,
            lineHeight: 1.7,
            color: "var(--text-primary)",
            fontWeight: 400,
          }}
        >
          {word.meaning_short}
        </p>

        <div
          className="text-center"
          style={{
            fontFamily: "var(--font-serif-jp)",
            color: "var(--text-muted)",
          }}
          aria-hidden="true"
        >
          ─
        </div>

        <JapaneseNote note={word.japanese_note} />
      </div>

      {/* Bottom meta — same as front */}
      <div className="mt-3 flex w-full items-center justify-between">
        <span
          className="font-mono"
          style={{
            fontSize: 8,
            color: "var(--cyber-phosphor)",
            opacity: 0.6,
          }}
        >
          CAT://{word.category}
        </span>
        <span
          className="font-mono"
          style={{
            fontSize: 8,
            color: "var(--cyber-phosphor)",
            opacity: 0.6,
          }}
        >
          {formatCoords(word.origin_coords)}
        </span>
      </div>
    </div>
  );
}
