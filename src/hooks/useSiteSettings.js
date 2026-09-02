import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

// site_settings is a key/value table (see supabase/schema.sql). This hook returns
// it collapsed into a plain { [key]: value } object for easy destructuring, e.g.
// const { settings } = useSiteSettings(); settings.hero_tagline
export function useSiteSettings() {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchSettings() {
      setLoading(true);
      const { data, error } = await supabase.from("site_settings").select("*");

      if (cancelled) return;
      if (error) {
        setError(error);
      } else {
        const map = {};
        (data || []).forEach((row) => {
          map[row.key] = row.value;
        });
        setSettings(map);
      }
      setLoading(false);
    }

    fetchSettings();
    return () => {
      cancelled = true;
    };
  }, []);

  return { settings, loading, error };
}
