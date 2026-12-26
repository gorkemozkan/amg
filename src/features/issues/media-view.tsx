import Image from "next/image";
import { useTranslations } from "next-intl";
import type { IssueMedia } from "@/data/schema";

type MediaViewProps = { media: IssueMedia; url?: string };

/** One photo or video. Without an address yet, it keeps its place. */
export function MediaView({ media, url }: MediaViewProps) {
  const t = useTranslations("media");
  const frame = "relative aspect-video w-full overflow-hidden bg-muted";
  if (!url) return <div className={frame} />;

  if (media.type === "video") {
    return (
      // biome-ignore lint/a11y/useMediaCaption: Owners' clips of engine noises have no captions.
      <video
        src={url}
        controls
        playsInline
        preload="metadata"
        aria-label={media.caption || t("title")}
        className={`${frame} object-contain`}
      />
    );
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      title={t("open")}
      className={`${frame} block`}
    >
      <Image
        src={url}
        alt={media.caption || t("title")}
        fill
        // Private files have short-lived addresses, so there is no point in
        // sending them through the image optimiser.
        unoptimized
        className="object-cover"
      />
    </a>
  );
}
