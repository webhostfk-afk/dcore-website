"use client";
import { useTheme } from "./theme";

// The page frame of demo 2. `data-theme` switches the "night:" classes (see globals.css) of everything inside it.
export default function D2Page({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div data-theme={useTheme()} className={`d2-page ${className}`}>
      {children}
    </div>
  );
}
