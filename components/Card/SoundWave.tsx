/**
 * Decorative sound-wave glyph below the IPA / kana on the card front.
 * DESIGN.md §4: 極細線、退色蛍光グリーン opacity 0.5。
 */
export function SoundWave() {
  // Symmetrical wave — center bars are tall, edges short.
  // Hand-tuned heights so the silhouette tapers naturally.
  const bars = [2, 4, 7, 11, 14, 11, 7, 4, 2];
  const barWidth = 1;
  const gap = 4;
  const totalWidth = bars.length * barWidth + (bars.length - 1) * gap;
  const maxHeight = Math.max(...bars);

  return (
    <svg
      width={totalWidth}
      height={maxHeight}
      viewBox={`0 0 ${totalWidth} ${maxHeight}`}
      aria-hidden="true"
    >
      {bars.map((h, i) => {
        const x = i * (barWidth + gap);
        const y = (maxHeight - h) / 2;
        return (
          <line
            key={i}
            x1={x + barWidth / 2}
            x2={x + barWidth / 2}
            y1={y}
            y2={y + h}
            stroke="var(--cyber-phosphor)"
            strokeOpacity={0.5}
            strokeWidth={0.8}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}
