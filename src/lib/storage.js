import { supabase } from "./supabaseClient";

/**
 * Resolve a Storage object path (as saved on a row, e.g. "abc123.jpg") to a public
 * URL. Returns null if path is falsy so callers can fall back to a placeholder.
 */
export function getPublicUrl(bucket, path) {
  if (!path || !supabase) return null;
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data?.publicUrl || null;
}

/**
 * Upload a File to a bucket under a collision-resistant path and return the path
 * to store on the row (not the public URL — resolve that with getPublicUrl when
 * rendering, so a bucket rename/move only needs updating in one place).
 */
export async function uploadFile(bucket, file) {
  const ext = file.name.includes(".") ? file.name.split(".").pop() : "";
  const path = `${crypto.randomUUID()}${ext ? `.${ext}` : ""}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  return path;
}

export async function deleteFile(bucket, path) {
  if (!path) return;
  const { error } = await supabase.storage.from(bucket).remove([path]);
  if (error) throw error;
}
