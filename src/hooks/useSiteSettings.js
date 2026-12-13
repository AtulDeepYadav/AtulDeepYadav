import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";
import { normalizeSettings, fallbackSettings } from "../lib/content";

// Site-wide settings (tagline, bio, contact email, resume, social links) as one
// object. Fetched once in Layout and passed down, rather than per page.
export function useSiteSettings() {
  const [state, setState] = useState({
    settings: fallbackSettings,
    loading: isSupabaseConfigured,
    error: null,
  });

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined;
    let cancelled = false;

    supabase
      .from("site_settings")
      .select("*")
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          // eslint-disable-next-line no-console
          console.error("Failed to load site_settings:", error);
          setState({ settings: fallbackSettings, loading: false, error });
        } else {
          setState({ settings: normalizeSettings(data), loading: false, error: null });
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
