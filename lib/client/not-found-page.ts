/**
 * Which address, if any, is currently showing the "We could not find that page" screen.
 *
 * Controls in the shared page frame (Save resource, Ask about this page) decide from the address
 * alone, and a missing page still has an address. The not-found screen records its address here
 * so those controls can stay away: nothing can be saved or asked about a page that does not exist.
 */
import { useSyncExternalStore } from "react";

let missingPath: string | null = null;
const listeners = new Set<() => void>();

function set(path: string | null) {
  if (missingPath === path) return;
  missingPath = path;
  listeners.forEach(listener => listener());
}

export function markNotFoundPage(path: string): () => void {
  set(path);
  return () => { if (missingPath === path) set(null); };
}

/** For effects, which run after the not-found screen has recorded itself. */
export const isNotFoundPage = (path: string) => missingPath === path;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useNotFoundPage(path: string): boolean {
  return useSyncExternalStore(subscribe, () => missingPath, () => null) === path;
}
