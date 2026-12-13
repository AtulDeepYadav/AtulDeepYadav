import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

// Published rows of a content table, normalized for the public pages.
// Without Supabase configured it returns `fallback` immediately. If Supabase is
// configured but the request fails, it returns no rows plus the error (rather than
// the built-in placeholder content, which would look like real data).
// `normalize` and `fallback` must be stable (module-level) values.
export function usePublishedRows(table, orderField, normalize, fallback, ascending = true) {
  const [state, setState] = useState(() =>
    isSupabaseConfigured
      ? { rows: [], loading: true, error: null }
      : { rows: fallback, loading: false, error: null }
  );

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined;
    let cancelled = false;

    supabase
      .from(table)
      .select("*")
      .eq("is_published", true)
      .order(orderField, { ascending })
      .order("created_at", { ascending: true })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          // eslint-disable-next-line no-console
          console.error(`Failed to load ${table}:`, error);
          setState({ rows: [], loading: false, error });
        } else {
          setState({ rows: (data || []).map(normalize), loading: false, error: null });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [table, orderField, normalize, fallback, ascending]);

  return state;
}
