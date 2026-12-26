import { ImagePlus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { type ChangeEvent, useRef, useState } from "react";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/confirm-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  changeCaption,
  removeMedia,
  uploadMedia,
  useMediaUrls,
} from "@/data/account/issue-media";
import { mediaExtensions } from "@/data/issue-media-rules";
import type { Issue } from "@/data/schema";
import { MediaView } from "./media-view";

const ACCEPTED = ["image/*", ...Object.keys(mediaExtensions)].join(",");

/** The issue's photos and videos, with uploading and captions. */
export function MediaEditor({ issue }: { issue: Issue }) {
  const t = useTranslations("media");
  const urls = useMediaUrls(issue.media);
  const fileInput = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const files = [...(input.files ?? [])];
    setIsUploading(true);
    for (const file of files) {
      const result = await uploadMedia(issue.id, file).catch(() => "failed");
      if (result === "added") continue;
      const problem = result as "tooLarge" | "unsupported" | "failed";
      toast.error(t(problem, { name: file.name }));
    }
    setIsUploading(false);
    input.value = ""; // Lets the same file be chosen again.
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-medium">{t("title")}</h3>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isUploading}
          onClick={() => fileInput.current?.click()}
        >
          <ImagePlus />
          {t(isUploading ? "uploading" : "add")}
        </Button>
        <input
          ref={fileInput}
          type="file"
          accept={ACCEPTED}
          multiple
          aria-label={t("add")}
          className="hidden"
          onChange={upload}
        />
      </div>
      {issue.media.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {issue.media.map((media) => (
            <li key={media.path} className="overflow-hidden rounded-lg border">
              <MediaView media={media} url={urls[media.path]} />
              <div className="flex items-center gap-1 p-1.5">
                <Input
                  // A new caption from elsewhere replaces what is shown.
                  key={media.caption}
                  defaultValue={media.caption}
                  aria-label={t("caption")}
                  placeholder={t("captionPlaceholder")}
                  className="border-transparent bg-transparent dark:bg-transparent"
                  onBlur={({ target }) => {
                    const caption = target.value.trim();
                    if (caption !== media.caption)
                      changeCaption(issue.id, media.path, caption);
                  }}
                />
                <ConfirmButton
                  icon={<Trash2 />}
                  label={t("remove")}
                  title={t("removeTitle")}
                  description={t("removeDescription")}
                  onConfirm={() => removeMedia(issue.id, media)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
