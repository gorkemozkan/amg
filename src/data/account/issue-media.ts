import { useEffect, useState } from "react";
import { updateIssue } from "@/data/actions";
import {
  createMedia,
  MAX_MEDIA_BYTES,
  MEDIA_BUCKET,
} from "@/data/issue-media-rules";
import type { IssueMedia } from "@/data/schema";
import { preparePhoto } from "@/lib/prepare-photo";
import { toUrlsByPath } from "@/lib/supabase/signed-urls";
import { requireAccount, useAccount } from "./account";

export type UploadResult = "added" | "tooLarge" | "unsupported" | "failed";

const URL_LIFETIME_SECONDS = 60 * 60;

/** Stores a photo or video and adds it to the issue. */
export async function uploadMedia(
  issueId: string,
  file: File,
): Promise<UploadResult> {
  const content = await prepare(file);
  if (!content) return "unsupported";
  if (content.size > MAX_MEDIA_BYTES) return "tooLarge";

  const { supabase, owner } = requireAccount();
  const media = createMedia(owner, issueId, content.type);
  if (!media) return "unsupported";

  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(media.path, content, { contentType: content.type });
  if (error) return "failed";

  updateIssue(issueId, (issue) => ({
    // The change may be applied again after a conflict, so add it only once.
    media: [...issue.media.filter(({ path }) => path !== media.path), media],
  }));
  return "added";
}

async function prepare(file: File): Promise<Blob | null> {
  if (!file.type.startsWith("image/")) return file;
  return preparePhoto(file).catch(() => null);
}

/** Deletes the files of a removed photo or issue. */
export async function deleteMediaFiles(media: IssueMedia[]) {
  if (media.length === 0 || !useAccount.getState().account) return;
  const { supabase } = requireAccount();
  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .remove(media.map(({ path }) => path));
  if (error) console.error(error);
}

export function removeMedia(issueId: string, media: IssueMedia) {
  updateIssue(issueId, (issue) => ({
    media: issue.media.filter(({ path }) => path !== media.path),
  }));
  void deleteMediaFiles([media]);
}

export function changeCaption(issueId: string, path: string, caption: string) {
  updateIssue(issueId, (issue) => ({
    media: issue.media.map((item) =>
      item.path === path ? { ...item, caption } : item,
    ),
  }));
}

/** Temporary addresses for private files, by path. */
export function useMediaUrls(media: IssueMedia[]): Record<string, string> {
  const [urls, setUrls] = useState<Record<string, string>>({});
  const paths = media.map(({ path }) => path).join("\n");

  useEffect(() => {
    if (!paths) return;
    let isCurrent = true;
    const load = async () => {
      const { supabase } = requireAccount();
      const { data } = await supabase.storage
        .from(MEDIA_BUCKET)
        .createSignedUrls(paths.split("\n"), URL_LIFETIME_SECONDS);
      if (isCurrent && data) setUrls(toUrlsByPath(data));
    };
    load().catch(console.error);
    return () => {
      isCurrent = false;
    };
  }, [paths]);

  return urls;
}
