import type { SupabaseClient } from "@supabase/supabase-js";
import { after } from "next/server";
import { createRecordsRepository } from "@/data/account/records-repository";
import { createStarterData } from "@/data/starter-data";
import { createAdminClient } from "@/lib/supabase/server";
import { hashToken } from "@/lib/tokens";
import { createRecordsHandler } from "@/mcp/create-handler";

async function handleRequest(request: Request): Promise<Response> {
  const supabase = createAdminClient();
  if (!supabase) return refuse(501, "This app is not connected to Supabase.");

  const owner = await findOwner(supabase, request);
  if (!owner) return refuse(401, "Missing or unknown agent key.");

  const handle = createRecordsHandler({
    owner,
    supabase,
    repository: createRecordsRepository(supabase, owner, () =>
      createStarterData("en"),
    ),
    origin: publicOrigin(request),
  });
  return handle(request);
}

/** The key decides whose records the agent works with. */
async function findOwner(
  supabase: SupabaseClient,
  request: Request,
): Promise<string | null> {
  const [, key] =
    request.headers.get("authorization")?.match(/^Bearer (.+)$/i) ?? [];
  if (!key) return null;

  const { data: token } = await supabase
    .from("agent_tokens")
    .select("id, owner")
    .eq("token_hash", await hashToken(key))
    .maybeSingle()
    .throwOnError();
  if (!token) return null;

  after(() =>
    supabase
      .from("agent_tokens")
      .update({ last_used_at: new Date().toISOString() })
      .eq("id", token.id),
  );
  return String(token.owner);
}

/** The address the agent used. Behind a proxy, request.url is the internal one. */
function publicOrigin(request: Request): string {
  const url = new URL(request.url);
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const protocol = request.headers.get("x-forwarded-proto");
  return `${protocol ?? url.protocol.replace(":", "")}://${host ?? url.host}`;
}

function refuse(status: number, message: string): Response {
  return Response.json({ error: message }, { status });
}

export { handleRequest as GET, handleRequest as POST };
