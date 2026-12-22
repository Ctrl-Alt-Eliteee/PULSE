"use client";

import { useCallback, useMemo, useSyncExternalStore, type Dispatch, type SetStateAction } from "react";

const CHANGE_EVENT = "pulse-local-state-change";

export default function useStoredState<T>(key: string, fallback: T): [T, Dispatch<SetStateAction<T>>] {
  const subscribe = useCallback((callback: () => void) => {
    window.addEventListener("storage", callback);
    window.addEventListener(CHANGE_EVENT, callback);
    return () => {
      window.removeEventListener("storage", callback);
      window.removeEventListener(CHANGE_EVENT, callback);
    };
  }, []);
  const getSnapshot = useCallback(() => window.localStorage.getItem(key), [key]);
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const value = useMemo(() => {
    if (raw === null) return fallback;
    try { return JSON.parse(raw) as T; } catch { return fallback; }
  }, [fallback, raw]);
  const setValue = useCallback<Dispatch<SetStateAction<T>>>((next) => {
    const currentRaw = window.localStorage.getItem(key);
    let current = fallback;
    if (currentRaw !== null) {
      try { current = JSON.parse(currentRaw) as T; } catch { current = fallback; }
    }
    const resolved = typeof next === "function" ? (next as (previous: T) => T)(current) : next;
    try {
      window.localStorage.setItem(key, JSON.stringify(resolved));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch { /* The in-memory snapshot remains usable if storage is unavailable. */ }
  }, [fallback, key]);
  return [value, setValue];
}
