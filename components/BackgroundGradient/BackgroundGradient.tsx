import type { Category } from "@/types";

/**
 * Fixed-position radial gradient that tints the void with the active word's
 * category color. DESIGN.md §3 — center opacity 0.12, fades to pure #0A0A0A
 * at the 70% mark. Never go denser; the gradient is atmosphere, not subject.
 *
 * Round 1.5 renders this once for the single static card. Future rounds
 * cross-fade between two of these layers when the category changes during
 * a swipe (DESIGN.md §8 ①).
 */
const CATEGORY_RGB: Record<Category, string> = {
  emotion: "201, 123, 168",
  nature: "123, 180, 201",
  between_people: "212, 168, 90",
  living: "155, 201, 168",
};

export function BackgroundGradient({ category }: { category: Category }) {
  const rgb = CATEGORY_RGB[category];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background: `radial-gradient(ellipse at 50% 50%, rgba(${rgb}, 0.12) 0%, rgba(10, 10, 10, 1) 70%)`,
      }}
    />
  );
}
