import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** Null when no project is set up; the app then keeps records in the browser. */
export const supabase = url && key ? createClient(url, key) : null;
