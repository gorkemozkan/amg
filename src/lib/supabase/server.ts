import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Passes over the access rules, so callers must check what they may show.
 * Null when no project is set up.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
