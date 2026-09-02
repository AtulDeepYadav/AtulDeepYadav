import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchProjects() {
      setLoading(true);
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (cancelled) return;
      if (error) setError(error);
      else setProjects(data || []);
      setLoading(false);
    }

    fetchProjects();
    return () => {
      cancelled = true;
    };
  }, []);

  return { projects, loading, error };
}
