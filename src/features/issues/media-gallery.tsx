import { useTranslations } from "next-intl";
import type { IssueMedia } from "@/data/schema";
import { MediaView } from "./media-view";

type MediaGalleryProps = {
  media: IssueMedia[];
  urls: Record<string, string>;
};

/** Photos and videos to look at, without editing. */
export function MediaGallery({ media, urls }: MediaGalleryProps) {
  const t = useTranslations("media");
  if (media.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="font-medium">{t("title")}</h3>
      <ul className="grid gap-3">
        {media.map((item) => (
          <li key={item.path} className="overflow-hidden rounded-lg border">
            <MediaView media={item} url={urls[item.path]} />
            {item.caption && <p className="p-3">{item.caption}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
