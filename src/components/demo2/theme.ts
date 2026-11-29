"use client";
import { useSyncExternalStore } from "react";
import { createPersistentStore } from "@/lib/persist";

// Light / dark choice of the demo 2 page, remembered in the visitor's browser.
export type Mode = "light" | "dark";
export const themeStore = createPersistentStore<Mode>("dcore-demo-theme", "light");
export const useTheme = () => useSyncExternalStore(themeStore.subscribe, themeStore.getSnapshot, themeStore.getServerSnapshot);
