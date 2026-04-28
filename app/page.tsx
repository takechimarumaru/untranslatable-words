import wordsData from "@/data/words.json";
import type { Word } from "@/types";
import { BackgroundGradient } from "@/components/BackgroundGradient/BackgroundGradient";
import { WordCard } from "@/components/WordCard/WordCard";
import { ActionIcons } from "@/components/ActionIcons/ActionIcons";

const words = wordsData as Word[];

// Round 1.5: a single static card. Index is fixed at 1, total mirrors the
// eventual 200-word library so the chrome reads "N°001 / 200" per DESIGN.md §5.
const TOTAL_WORDS = 200;
const ACTIVE_INDEX = 1;

export default function Home() {
  const word = words[0];
  const padded = String(ACTIVE_INDEX).padStart(3, "0");

  return (
    <main className="relative w-full" style={{ minHeight: "100dvh" }}>
      <BackgroundGradient category={word.category} />

      <div
        className="relative mx-auto flex w-full flex-col"
        style={{ maxWidth: 420, minHeight: "100dvh" }}
      >
        {/* Top-left: ordinal */}
        <div
          className="absolute font-mono"
          style={{
            top: 16,
            left: 18,
            fontSize: 10,
            letterSpacing: "1px",
            opacity: 0.4,
          }}
        >
          N°{padded} / {TOTAL_WORDS}
        </div>

        {/* Top-right: save + share */}
        <div
          className="absolute"
          style={{ top: 16, right: 18 }}
        >
          <ActionIcons />
        </div>

        {/* Centered word block */}
        <div className="flex flex-1 items-center justify-center">
          <WordCard word={word} />
        </div>

        {/* Bottom hint */}
        <div
          className="text-center font-mono"
          style={{
            paddingBottom: 18,
            fontSize: 8,
            letterSpacing: "1px",
            opacity: 0.18,
          }}
        >
          tap to read more
        </div>
      </div>
    </main>
  );
}
