import "server-only";
import { z } from "zod";
import { MEDIA_BUCKET } from "@/data/issue-media-rules";
import { vehicleDataSchema } from "@/data/schema";
import { type SharedIssue, toSharedIssue } from "@/data/shared-issue";
import { createAdminClient } from "@/lib/supabase/server";
import { toUrlsByPath } from "@/lib/supabase/signed-urls";

/** Long enough to watch the videos, short enough to end soon after revoking. */
const URL_LIFETIME_SECONDS = 2 * 60 * 60;

const shareSchema = z.object({ owner: z.string(), issue_id: z.string() });
const vehicleRowSchema = z.object({ data: vehicleDataSchema });

/** Null when the link was turned off, never existed or its issue is gone. */
export async function loadSharedIssue(
  token: string,
): Promise<(SharedIssue & { mediaUrls: Record<string, string> }) | null> {
  const supabase = createAdminClient();
  if (!supabase) return null;

  const { data: shareRow } = await supabase
    .from("issue_shares")
    .select("owner, issue_id")
    .eq("token", token)
    .maybeSingle()
    .throwOnError();
  if (!shareRow) return null;
  const { owner, issue_id } = shareSchema.parse(shareRow);

  const { data: vehicleRow } = await supabase
    .from("vehicles")
    .select("data")
    .eq("owner", owner)
    .maybeSingle()
    .throwOnError();
  if (!vehicleRow) return null;
  const { data } = vehicleRowSchema.parse(vehicleRow);
  const shared = toSharedIssue(data, issue_id);
  if (!shared) return null;

  // The records are the owner's to edit, so never sign files of someone else.
  const paths = shared.issue.media
    .map(({ path }) => path)
    .filter((path) => path.startsWith(`${owner}/`));
  if (paths.length === 0) return { ...shared, mediaUrls: {} };

  const { data: signed } = await supabase.storage
    .from(MEDIA_BUCKET)
    .createSignedUrls(paths, URL_LIFETIME_SECONDS);
  return { ...shared, mediaUrls: toUrlsByPath(signed ?? []) };
}
