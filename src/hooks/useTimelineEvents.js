import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

// Returned oldest-first (ascending sort_key) — pages that want newest-first (the
// original UI showed newest at the top) should reverse the array themselves,
// same as the old hardcoded About.js did.
export function useTimelineEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchEvents() {
      setLoading(true);
      const { data, error } = await supabase
        .from("timeline_events")
        .select("*")
        .eq("is_published", true)
        .order("sort_key", { ascending: true });

      if (cancelled) return;
      if (error) setError(error);
      else setEvents(data || []);
      setLoading(false);
    }

    fetchEvents();
    return () => {
      cancelled = true;
    };
  }, []);

  return { events, loading, error };
}
