import { usePublishedRows } from "./usePublishedRows";
import { normalizeGalleryImage, fallbackGallery } from "../lib/content";

export function useGalleryImages() {
  const { rows, loading, error } = usePublishedRows("gallery_images", "display_order", normalizeGalleryImage, fallbackGallery);
  return { images: rows, loading, error };
}
