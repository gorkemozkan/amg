import type { SupabaseClient } from "@supabase/supabase-js";
import { randomToken } from "@/lib/tokens";

/** Whose issues to share, and the connection to do it with. */
export type AccountAccess = { supabase: SupabaseClient; owner: string };

/** Returns the token of the issue's link, or null when it is not shared. */
export async function findShareToken(
  { supabase, owner }: AccountAccess,
  issueId: string,
): Promise<string | null> {
  const { data } = await supabase
    .from("issue_shares")
    .select("token")
    .eq("owner", owner)
    .eq("issue_id", issueId)
    .maybeSingle()
    .throwOnError();
  return data ? String(data.token) : null;
}

export async function createShareToken(
  { supabase, owner }: AccountAccess,
  issueId: string,
): Promise<string> {
  const token = randomToken();
  await supabase
    .from("issue_shares")
    .insert({ token, owner, issue_id: issueId })
    .throwOnError();
  return token;
}

export async function deleteShare(
  { supabase, owner }: AccountAccess,
  issueId: string,
) {
  await supabase
    .from("issue_shares")
    .delete()
    .eq("owner", owner)
    .eq("issue_id", issueId)
    .throwOnError();
}
