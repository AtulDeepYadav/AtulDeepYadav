import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export function useGalleryImages() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchImages() {
      setLoading(true);
      const { data, error } = await supabase
        .from("gallery_images")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (cancelled) return;
      if (error) setError(error);
      else setImages(data || []);
      setLoading(false);
    }

    fetchImages();
    return () => {
      cancelled = true;
    };
  }, []);

  return { images, loading, error };
}
