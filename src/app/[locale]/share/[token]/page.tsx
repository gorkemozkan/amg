import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { loadSharedIssue } from "@/features/share/load-shared-issue";
import { SharedIssueView } from "@/features/share/shared-issue-view";
import { UnavailableNote } from "@/features/share/unavailable-note";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("share");
  return {
    title: t("pageTitle"),
    robots: { index: false, follow: false },
    // The address is the key to the page, so do not pass it on to other sites.
    referrer: "no-referrer",
  };
}

type SharePageProps = Pick<PageProps<"/[locale]/share/[token]">, "params">;

/** Public: anyone with the link sees the issue, without the owner's app. */
export default function SharePage({ params }: SharePageProps) {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-5xl p-4 md:p-8">
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <SharedIssue params={params} />
      </Suspense>
    </main>
  );
}

async function SharedIssue({ params }: SharePageProps) {
  const { token } = await params;
  const shared = await loadSharedIssue(token);
  return shared ? <SharedIssueView {...shared} /> : <UnavailableNote />;
}
