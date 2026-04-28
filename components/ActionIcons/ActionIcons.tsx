/**
 * Top-right pair of action icons — save (♡) and share (↗).
 * DESIGN.md §5: 18×18, var(--color-accent), stacked with 12px gap.
 *
 * Drawn as inline SVG (not Unicode hearts) so iOS Safari can't fall back to
 * emoji presentation, and so stroke width and proportions stay identical
 * across browsers.
 *
 * Round 1.5 keeps the pair purely visual — saving and sharing wire up in
 * Round 4 onward. The eventual save-toggle / share dialog is structured so
 * each icon already lives in its own button surface.
 */

const SIZE = 18;

function HeartIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg
      width={SIZE}
      height={SIZE}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20.5s-7.5-4.6-9.6-9.5C1 7.5 4 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.7 1.1-1.6 2.7-2.7 4.7-2.7C20 4.5 23 7.5 21.6 11c-2.1 4.9-9.6 9.5-9.6 9.5z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg
      width={SIZE}
      height={SIZE}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

export function ActionIcons() {
  return (
    <div
      className="flex flex-col items-center"
      style={{ gap: 12, color: "var(--color-accent)" }}
    >
      <button
        type="button"
        aria-label="保存"
        className="grid place-items-center"
        style={{ width: SIZE, height: SIZE }}
      >
        <HeartIcon />
      </button>
      <button
        type="button"
        aria-label="共有"
        className="grid place-items-center"
        style={{ width: SIZE, height: SIZE }}
      >
        <ShareIcon />
      </button>
    </div>
  );
}
