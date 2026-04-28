/**
 * Thin meta strip below the title bar. 28px tall.
 * Left:  N°042 / 200  (current word ordinal / total)
 * Right: CAT://emotion (current word category)
 * DESIGN.md §4 — phosphor green at 0.7 opacity, monospace 9px.
 */
export function MetaBar({
  index,
  total,
  category,
}: {
  index: number;
  total: number;
  category: string;
}) {
  const padded = String(index).padStart(3, "0");
  return (
    <div
      className="flex items-center justify-between font-mono"
      style={{
        height: 28,
        flexShrink: 0,
        paddingInline: 12,
        fontSize: 9,
        color: "var(--cyber-phosphor)",
        opacity: 0.7,
      }}
    >
      <span>
        N°{padded} / {total}
      </span>
      <span>CAT://{category}</span>
    </div>
  );
}
