"use client";

import { useState } from "react";
import type { Word } from "@/types";
import { CardFront } from "./CardFront";
import { CardBack } from "./CardBack";

export function Card({ word }: { word: Word }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((v) => !v)}
      className="flip-perspective relative h-full w-full cursor-pointer text-left select-none"
      style={{
        WebkitUserSelect: "none",
        userSelect: "none",
      }}
      aria-pressed={flipped}
      aria-label={`${word.word_display} ${word.pronunciation_ja} - ${
        flipped ? "意味を表示中。タップで原語へ戻る" : "原語を表示中。タップで意味を表示"
      }`}
    >
      <div
        className="flip-inner relative h-full w-full"
        style={{
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        <CardFront word={word} />
        <CardBack word={word} />
      </div>
    </button>
  );
}
