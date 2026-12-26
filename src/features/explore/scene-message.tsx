import { useTranslations } from "next-intl";

export function SceneMessage({
  message,
}: {
  message: "loading" | "unsupported";
}) {
  const t = useTranslations("explore");
  return (
    <p className="flex h-full items-center justify-center p-6 text-center text-muted-foreground text-sm">
      {t(message)}
    </p>
  );
}
