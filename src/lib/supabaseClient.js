import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

// During local dev before .env.local is set up (or if a deploy is missing the env
// vars), fail loudly in the console instead of a confusing runtime crash deep in
// some component.
if (!supabaseUrl || !supabaseAnonKey) {
  // eslint-disable-next-line no-console
  console.error(
    "Missing REACT_APP_SUPABASE_URL / REACT_APP_SUPABASE_ANON_KEY. " +
    "Copy .env.example to .env.local and fill in your Supabase project's values."
  );
}

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// null when not configured: createClient throws on an empty URL, which would take
// the whole site down. Callers check isSupabaseConfigured before using it.
export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null;
