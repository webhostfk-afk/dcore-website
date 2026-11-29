"use client";
import { themeStore, useTheme } from "./theme";

const SUN = "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5";
const MOON = "M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z";

// Shows the sun in dark mode and the moon in light mode: the mode a click leads to.
export default function ThemeToggle({ className }: { className: string }) {
  const dark = useTheme() === "dark";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" aria-label={label} title={label} onClick={() => themeStore.set(dark ? "light" : "dark")} className={className}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dark ? SUN : MOON} />
      </svg>
    </button>
  );
}
