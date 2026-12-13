import { usePublishedRows } from "./usePublishedRows";
import { normalizeProject, fallbackProjects } from "../lib/content";

export function useProjects() {
  const { rows, loading, error } = usePublishedRows("projects", "display_order", normalizeProject, fallbackProjects);
  return { projects: rows, loading, error };
}
