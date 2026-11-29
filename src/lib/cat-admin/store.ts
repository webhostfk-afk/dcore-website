"use client";
import { useMemo, useSyncExternalStore } from "react";
import { merge, NOTHING_SAVED, type Saved, type Seed } from "./types";

// There is no backend: the changes of the admin are kept in the browser's localStorage.
const KEY = "dcore-demo-catadmin";
const listeners = new Set<() => void>();
let cache: { raw: string | null; value: Saved } = { raw: null, value: NOTHING_SAVED };

function read(): Saved {
  const raw = window.localStorage.getItem(KEY);
  if (raw !== cache.raw) {
    let value = NOTHING_SAVED;
    try {
      if (raw) value = { ...NOTHING_SAVED, ...(JSON.parse(raw) as Saved) };
    } catch {}
    cache = { raw, value };
  }
  return cache.value;
}

function subscribe(l: () => void) {
  listeners.add(l);
  window.addEventListener("storage", l);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", l);
  };
}

// false when the browser has no room left (pictures take most of it)
export function save(change: (s: Saved) => Saved): boolean {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(change(read())));
  } catch {
    return false;
  }
  listeners.forEach((l) => l());
  return true;
}

export function resetAll() {
  window.localStorage.removeItem(KEY);
  listeners.forEach((l) => l());
}

// The demo data with the admin's changes. `ready` is false during server rendering, before the browser data is known.
export function useCatalog(seed: Seed) {
  const saved = useSyncExternalStore(subscribe, read, () => NOTHING_SAVED);
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const data = useMemo(() => merge(seed, saved), [seed, saved]);
  return { ...data, ready };
}
