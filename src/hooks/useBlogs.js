import { usePublishedRows } from "./usePublishedRows";
import { normalizeBlog, fallbackBlogs } from "../lib/content";

export function useBlogs() {
  const { rows, loading, error } = usePublishedRows("blogs", "display_order", normalizeBlog, fallbackBlogs);
  return { blogs: rows, loading, error };
}
