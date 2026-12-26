import { Copy, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  createShareToken,
  deleteShare,
  findShareToken,
} from "@/data/account/issue-shares";
import type { Issue } from "@/data/schema";

type ShareDialogProps = { issue: Issue; onClose: () => void };

/** Creates, copies and turns off the link that shows this issue. */
export function ShareDialog({ issue, onClose }: ShareDialogProps) {
  const t = useTranslations("share");
  /** Undefined until we know whether a link exists. */
  const [token, setToken] = useState<string | null>();
  const url = token && `${window.location.origin}/share/${token}`;

  useEffect(() => {
    findShareToken(issue.id).then(setToken, () => toast.error(t("failed")));
  }, [issue.id, t]);

  const create = async () => setToken(await createShareToken(issue.id));
  const stop = async () => {
    await deleteShare(issue.id);
    setToken(null);
    toast.success(t("stopped"));
  };
  const copy = async (link: string) => {
    await navigator.clipboard.writeText(link);
    toast.success(t("copied"));
  };
  const reportFailure = () => {
    toast.error(t("failed"));
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("hint")}</DialogDescription>
        </DialogHeader>
        <ul className="list-disc space-y-2 pl-4 text-muted-foreground">
          <li>{t("visible")}</li>
          <li>{t("hidden")}</li>
          {issue.media.length > 0 && <li>{t("videoLocation")}</li>}
        </ul>
        {url && (
          <div className="flex gap-2">
            <Input
              readOnly
              value={url}
              aria-label={t("link")}
              onFocus={(event) => event.target.select()}
            />
            <Button onClick={() => copy(url).catch(reportFailure)}>
              <Copy />
              {t("copy")}
            </Button>
          </div>
        )}
        {isLocal() && <p className="text-status-issue">{t("localOnly")}</p>}
        <DialogFooter>
          {url ? (
            <>
              <Button
                variant="destructive"
                onClick={() => stop().catch(reportFailure)}
              >
                {t("stop")}
              </Button>
              {"share" in navigator && (
                <Button
                  variant="outline"
                  // Closing the system's share sheet also counts as an error.
                  onClick={() =>
                    navigator.share({ title: issue.title, url }).catch(() => {})
                  }
                >
                  <Send />
                  {t("send")}
                </Button>
              )}
            </>
          ) : (
            <Button
              disabled={token === undefined}
              onClick={() => create().catch(reportFailure)}
            >
              {t("create")}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** True while the app runs on the owner's computer, out of others' reach. */
function isLocal(): boolean {
  return /^(.+\.)?localhost$|^127\.|^\[::1\]$/.test(window.location.hostname);
}
