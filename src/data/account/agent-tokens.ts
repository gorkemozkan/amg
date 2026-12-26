import { z } from "zod";
import { hashToken, randomToken } from "@/lib/tokens";
import { requireAccount } from "./account";

const agentSchema = z.object({
  id: z.string(),
  name: z.string(),
  last_used_at: z.string().nullable(),
});

export type Agent = z.infer<typeof agentSchema>;

export async function listAgents(): Promise<Agent[]> {
  const { supabase, owner } = requireAccount();
  const { data } = await supabase
    .from("agent_tokens")
    .select("id, name, last_used_at")
    .eq("owner", owner)
    .order("created_at")
    .throwOnError();
  return z.array(agentSchema).parse(data);
}

/** Returns the key, which cannot be read again later. */
export async function createAgent(name: string): Promise<string> {
  const { supabase, owner } = requireAccount();
  const key = randomToken();
  await supabase
    .from("agent_tokens")
    .insert({ owner, name, token_hash: await hashToken(key) })
    .throwOnError();
  return key;
}

export async function deleteAgent(id: string) {
  const { supabase } = requireAccount();
  await supabase.from("agent_tokens").delete().eq("id", id).throwOnError();
}
