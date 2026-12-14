import { useSyncExternalStore } from "react";
import { initialState, normalize, todayISO, type State } from "./progress";

const KEY = "playbook-progress-v1";
const SERVER = initialState();
const subs = new Set<() => void>();
let cache: State | null = null;

function read(): State {
  if (cache === null) {
    try {
      cache = normalize(JSON.parse(localStorage.getItem(KEY) ?? "null"));
    } catch {
      cache = initialState();
    }
  }
  return cache;
}

function subscribe(fn: () => void) {
  subs.add(fn);
  // Tab lain mengubah progres: baca ulang.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      fn();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    subs.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): State {
  return useSyncExternalStore(subscribe, read, () => SERVER);
}

export function update(fn: (s: State) => State) {
  cache = fn(read());
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Penyimpanan penuh atau diblokir: progres tetap jalan di tab ini.
  }
  subs.forEach((f) => f());
}

const noop = () => () => {};
// Tanggal hari ini hanya dibaca di browser; saat prerender "" (tidak ada yang lewat tenggat).
export function useToday(): string {
  return useSyncExternalStore(noop, todayISO, () => "");
}
