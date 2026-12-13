import { usePublishedRows } from "./usePublishedRows";
import { normalizeUpdate, fallbackUpdates } from "../lib/content";

// Short dated updates, newest first.
export function useUpdates() {
  const { rows, loading, error } = usePublishedRows("updates", "posted_on", normalizeUpdate, fallbackUpdates, false);
  return { updates: rows, loading, error };
}
