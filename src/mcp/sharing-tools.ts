import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import {
  createShareToken,
  deleteShare,
  findShareToken,
} from "@/data/account/issue-shares";
import {
  createMedia,
  MEDIA_BUCKET,
  mediaExtensions,
} from "@/data/issue-media-rules";
import { issueMediaSchema } from "@/data/schema";
import { changeIssue } from "@/data/updates";
import {
  findOrThrow,
  loadRecords,
  respond,
  saveRecords,
  type ToolContext,
} from "./tool-context";

const issueId = z.string().describe("Id of the issue");
const mimeTypes = Object.keys(mediaExtensions) as [string, ...string[]];

export function registerSharingTools(server: McpServer, context: ToolContext) {
  const { supabase, owner, origin } = context;
  const files = supabase.storage.from(MEDIA_BUCKET);

  server.registerTool(
    "create_media_upload",
    {
      title: "Create media upload",
      description:
        "First step to add a photo or video of up to 50 MB to an issue. Returns an address: send the file there with an HTTP PUT and its content type, then call attach_media.",
      inputSchema: z.object({
        issueId,
        mimeType: z.enum(mimeTypes),
        caption: z.string().default(""),
      }),
    },
    async ({ issueId, mimeType, caption }) => {
      findOrThrow((await loadRecords(context)).issues, issueId);
      const media = createMedia(owner, issueId, mimeType, caption);
      if (!media) throw new Error(`Cannot store files of type ${mimeType}.`);

      const { data, error } = await files.createSignedUploadUrl(media.path);
      if (error) throw error;
      return respond({
        uploadUrl: data.signedUrl,
        method: "PUT",
        headers: { "content-type": mimeType },
        media,
      });
    },
  );

  server.registerTool(
    "attach_media",
    {
      title: "Attach media",
      description:
        "Second step: shows an uploaded file on the issue. Pass on the media object from create_media_upload.",
      inputSchema: z.object({ issueId, media: issueMediaSchema }),
    },
    async ({ issueId, media }) => {
      if (!media.path.startsWith(`${owner}/${issueId}/`)) {
        throw new Error("This file does not belong to the issue.");
      }
      const { data: exists } = await files.exists(media.path);
      if (!exists) throw new Error("The file has not been uploaded yet.");

      const data = await saveRecords(context, ({ issues }) => {
        findOrThrow(issues, issueId);
        return {
          issues: changeIssue(issues, issueId, (issue) => ({
            media: [
              ...issue.media.filter(({ path }) => path !== media.path),
              media,
            ],
          })),
        };
      });
      return respond(findOrThrow(data.issues, issueId).media);
    },
  );

  server.registerTool(
    "share_issue",
    {
      title: "Share issue",
      description:
        "Returns a public link that shows one issue to anyone who has it, for example a mechanic. It hides plate, VIN and costs. Ask the owner before you create one.",
      inputSchema: z.object({ issueId }),
    },
    async ({ issueId }) => {
      findOrThrow((await loadRecords(context)).issues, issueId);
      const token =
        (await findShareToken(context, issueId)) ??
        (await createShareToken(context, issueId));
      return respond({ url: `${origin}/share/${token}` });
    },
  );

  server.registerTool(
    "stop_sharing_issue",
    {
      title: "Stop sharing issue",
      description: "Turns off the public link of an issue.",
      inputSchema: z.object({ issueId }),
      annotations: { destructiveHint: true },
    },
    async ({ issueId }) => {
      await deleteShare(context, issueId);
      return respond("The link is turned off.");
    },
  );
}
