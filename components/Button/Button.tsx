"use client";

import { useState } from "react";

type Props = {
  glyph: string;
  label: string;
  ariaLabel: string;
  onPress?: () => void;
  disabled?: boolean;
};

/**
 * Win95-style beveled button. Bevel inverts on press + 0.98 scale.
 * DESIGN.md §4 — height 40px, monospace 11px text. No border-radius.
 */
export function Button({ glyph, label, ariaLabel, onPress, disabled }: Props) {
  const [pressed, setPressed] = useState(false);

  return (
    <button
      type="button"
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onClick={onPress}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${pressed ? "bevel-in" : "bevel-out"} flex flex-1 items-center justify-center gap-1 font-mono select-none`}
      style={{
        height: 40,
        fontSize: 11,
        backgroundColor: "var(--window-bg)",
        color: "var(--text-primary)",
        transform: pressed ? "scale(0.98)" : "scale(1)",
        transition: "transform 0.08s ease-out",
        WebkitUserSelect: "none",
        userSelect: "none",
        cursor: disabled ? "default" : "pointer",
        opacity: disabled ? 0.6 : 1,
      }}
    >
      <span aria-hidden="true">{glyph}</span>
      <span>{label}</span>
    </button>
  );
}
