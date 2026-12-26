import type { IssueMedia } from "./schema";

/** The storage bucket has the same limits, see the migrations. */
export const MEDIA_BUCKET = "issue-media";
export const MAX_MEDIA_BYTES = 50 * 1024 * 1024;

/** File endings of the types that browsers can show. */
export const mediaExtensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "video/mp4": "mp4",
  "video/quicktime": "mov",
  "video/webm": "webm",
};

/** The first folder is the owner's, which the storage rules rely on. */
export function createMedia(
  owner: string,
  issueId: string,
  mimeType: string,
  caption = "",
): IssueMedia | null {
  const extension = mediaExtensions[mimeType];
  if (!extension) return null;
  return {
    path: `${owner}/${issueId}/${crypto.randomUUID()}.${extension}`,
    type: mimeType.startsWith("video/") ? "video" : "image",
    caption,
  };
}
