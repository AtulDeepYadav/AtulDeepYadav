import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export function useBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchBlogs() {
      setLoading(true);
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (cancelled) return;
      if (error) setError(error);
      else setBlogs(data || []);
      setLoading(false);
    }

    fetchBlogs();
    return () => {
      cancelled = true;
    };
  }, []);

  return { blogs, loading, error };
}
