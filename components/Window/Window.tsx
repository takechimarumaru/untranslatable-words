import { TitleBar } from "./TitleBar";

/**
 * Top-level Win95 window frame.
 * DESIGN.md §11: max-w 420 on desktop, fills viewport on mobile.
 * Height anchored to 100dvh (NEVER 100vh — see CLAUDE.md iOS Safari notes).
 */
export function Window({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="bevel-out mx-auto flex h-[100dvh] w-full max-w-[420px] flex-col"
      style={{ backgroundColor: "var(--window-bg)" }}
    >
      <TitleBar />
      {children}
    </div>
  );
}
