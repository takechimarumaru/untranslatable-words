import type { Word } from "@/types";
import { HudMarkers } from "./HudMarkers";
import { SoundWave } from "./SoundWave";

const CATEGORY_COLOR_VAR: Record<Word["category"], string> = {
  emotion: "var(--cat-emotion)",
  nature: "var(--cat-nature)",
  between_people: "var(--cat-between-people)",
  living: "var(--cat-living)",
};

function formatCoords([lat, lon]: [number, number]): string {
  const ns = lat >= 0 ? "N" : "S";
  const ew = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(1)}°${ns}·${Math.abs(lon).toFixed(1)}°${ew}`;
}

export function CardFront({ word }: { word: Word }) {
  return (
    <div
      className="flip-face absolute inset-0 bevel-out flex flex-col items-center px-6 py-5"
      style={{ backgroundColor: "var(--card-bg)" }}
    >
      <HudMarkers />

      {/* Top row: entry / language code */}
      <div className="flex w-full items-center justify-between">
        <span
          className="font-mono"
          style={{ fontSize: 9, color: "var(--text-muted)" }}
        >
          entry
        </span>
        <span
          className="font-mono"
          style={{ fontSize: 9, color: "var(--text-muted)" }}
        >
          {word.language_code}
        </span>
      </div>

      {/* Center stack: word, IPA, kana, sound wave, language */}
      <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
        <h1
          className="leading-none"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(40px, 11vw, 48px)",
            color: "var(--text-primary)",
            fontWeight: 400,
          }}
        >
          {word.word_display}
        </h1>

        {word.pronunciation_ipa ? (
          <div
            className="font-mono"
            style={{
              fontSize: 12,
              letterSpacing: "1.5px",
              color: "var(--text-secondary)",
            }}
          >
            {word.pronunciation_ipa}
          </div>
        ) : null}

        <div
          style={{
            fontFamily: "var(--font-serif-jp)",
            fontSize: 12,
            color: "var(--text-secondary)",
            fontWeight: 400,
          }}
        >
          {word.pronunciation_ja}
        </div>

        <div className="mt-1 flex justify-center">
          <SoundWave />
        </div>

        <div
          className="mt-2 italic"
          style={{
            fontFamily: "var(--font-serif-jp)",
            fontSize: 13,
            color: "var(--text-muted)",
            fontWeight: 400,
          }}
        >
          {word.language}
        </div>

        <div
          className="mt-2"
          style={{
            width: 60,
            height: 1.5,
            backgroundColor: CATEGORY_COLOR_VAR[word.category],
          }}
          aria-hidden="true"
        />
      </div>

      {/* Bottom meta */}
      <div className="flex w-full items-center justify-between">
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
