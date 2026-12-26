import { requireAccount } from "./account";

const TOKEN_BYTES = 32;

/** Returns the token of the issue's link, or null when it is not shared. */
export async function findShareToken(issueId: string): Promise<string | null> {
  const { supabase, owner } = requireAccount();
  const { data } = await supabase
    .from("issue_shares")
    .select("token")
    .eq("owner", owner)
    .eq("issue_id", issueId)
    .maybeSingle()
    .throwOnError();
  return data ? String(data.token) : null;
}

export async function createShareToken(issueId: string): Promise<string> {
  const { supabase, owner } = requireAccount();
  const token = randomToken();
  await supabase
    .from("issue_shares")
    .insert({ token, owner, issue_id: issueId })
    .throwOnError();
  return token;
}

export async function deleteShare(issueId: string) {
  const { supabase, owner } = requireAccount();
  await supabase
    .from("issue_shares")
    .delete()
    .eq("owner", owner)
    .eq("issue_id", issueId)
    .throwOnError();
}

function randomToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(TOKEN_BYTES));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}
