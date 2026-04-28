import wordsData from "@/data/words.json";
import type { Word } from "@/types";
import { Window } from "@/components/Window/Window";
import { MetaBar } from "@/components/MetaBar/MetaBar";
import { Card } from "@/components/Card/Card";
import { Button } from "@/components/Button/Button";
import { Footer } from "@/components/Footer/Footer";

const words = wordsData as Word[];

// Round 1: a single static card. Index is fixed at 1, total mirrors the
// eventual 200-word library so the chrome reads "N°001 / 200" per DESIGN.md.
const TOTAL_WORDS = 200;
const ACTIVE_INDEX = 1;

export default function Home() {
  const word = words[0];

  return (
    <main
      className="flex min-h-[100dvh] w-full"
      style={{ backgroundColor: "var(--bg-deep)" }}
    >
      <Window>
        <MetaBar
          index={ACTIVE_INDEX}
          total={TOTAL_WORDS}
          category={word.category}
        />

        <div className="flex flex-1 items-center justify-center px-[7.5%] py-2">
          <div className="h-full max-h-[70dvh] w-full">
            <Card word={word} />
          </div>
        </div>

        <div
          className="flex items-stretch gap-2"
          style={{
            height: 56,
            flexShrink: 0,
            paddingInline: 12,
            paddingBlock: 8,
          }}
        >
          <Button glyph="◁" label="back" ariaLabel="前の語" />
          <Button glyph="♡" label="save" ariaLabel="保存" />
          <Button glyph="↗" label="share" ariaLabel="共有" />
        </div>

        <Footer />
      </Window>
    </main>
  );
}
