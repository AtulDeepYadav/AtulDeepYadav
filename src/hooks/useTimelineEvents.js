import { usePublishedRows } from "./usePublishedRows";
import { normalizeTimelineEvent, fallbackTimeline } from "../lib/content";

export function useTimelineEvents() {
  const { rows, loading, error } = usePublishedRows("timeline_events", "sort_key", normalizeTimelineEvent, fallbackTimeline);
  return { events: rows, loading, error };
}
