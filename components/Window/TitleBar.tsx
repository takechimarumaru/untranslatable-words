/**
 * Win95-style title bar. 22px tall.
 * DESIGN.md §4: untranslatable.exe (left), 3 buttons (right) with bevel.
 *
 * In Round 1 the buttons are decorative — _ and □ never react,
 * × eventually opens About (Round 9). For now we render them as inert.
 */
function WindowControl({
  glyph,
  ariaLabel,
}: {
  glyph: string;
  ariaLabel: string;
}) {
  return (
    <span
      role="presentation"
      aria-label={ariaLabel}
      className="bevel-out inline-flex items-center justify-center font-mono leading-none select-none"
      style={{
        width: 13,
        height: 12,
        fontSize: 9,
        backgroundColor: "var(--window-bg)",
        color: "var(--text-primary)",
      }}
    >
      {glyph}
    </span>
  );
}

export function TitleBar() {
  return (
    <div
      className="flex items-center justify-between"
      style={{
        height: 22,
        flexShrink: 0,
        backgroundColor: "var(--titlebar-bg)",
        paddingInline: 6,
      }}
    >
      <span
        className="font-mono"
        style={{
          fontSize: 11,
          color: "var(--titlebar-text)",
          letterSpacing: "1px",
        }}
      >
        untranslatable.exe
      </span>
      <span className="flex items-center gap-1">
        <WindowControl glyph="_" ariaLabel="最小化(無効)" />
        <WindowControl glyph="□" ariaLabel="最大化(無効)" />
        <WindowControl glyph="×" ariaLabel="閉じる(About)" />
      </span>
    </div>
  );
}
