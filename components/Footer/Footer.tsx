"use client";

import { useEffect, useState } from "react";

const VERSION = "v0.1.0";

function formatTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

/**
 * 14px tall bottom row. Centered phosphor green text, ticks every second.
 * DESIGN.md §4: v0.1.0 · 00:42:17  時刻はリアルタイム更新.
 *
 * Time renders empty on the server to avoid hydration mismatch, then fills in
 * on first client tick.
 */
export function Footer() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () => setTime(formatTime(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className="flex items-center justify-center font-mono"
      style={{
        height: 14,
        flexShrink: 0,
        fontSize: 8,
        color: "var(--cyber-phosphor)",
        opacity: 0.4,
      }}
      aria-live="off"
    >
      <span>
        {VERSION}
        {time ? ` · ${time}` : ""}
      </span>
    </div>
  );
}
