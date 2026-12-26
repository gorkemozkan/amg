import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { findPart, findSystem, parts, systems } from "@/data/parts";
import { PartDetail } from "@/features/parts/part-detail";
import { SystemGrid } from "@/features/parts/system-grid";
import { SystemOverview } from "@/features/parts/system-overview";
import { inLocale } from "@/i18n/text";

type ExplorePageProps = PageProps<"/[locale]/explore/[[...path]]">;

export function generateStaticParams() {
  return [
    { path: [] },
    ...systems.map((system) => ({ path: [system.id] })),
    ...parts.map((part) => ({ path: [part.systemId, part.id] })),
  ];
}

export async function generateMetadata({
  params,
}: ExplorePageProps): Promise<Metadata> {
  const { system, part } = resolvePath((await params).path);
  const [t, locale] = await Promise.all([getTranslations("nav"), getLocale()]);
  const name = part?.name ?? system?.name;
  return { title: name ? inLocale(name, locale) : t("explore") };
}

export default function ExplorePage({ params }: ExplorePageProps) {
  return (
    <Suspense>
      <ExploreContent params={params} />
    </Suspense>
  );
}

async function ExploreContent({ params }: Pick<ExplorePageProps, "params">) {
  const { system, part } = resolvePath((await params).path);
  if (!system) return <SystemGrid />;
  const [t, locale] = await Promise.all([
    getTranslations("parts"),
    getLocale(),
  ]);

  return (
    <div className="space-y-4">
      <BackLink
        href={part ? `/explore/${system.id}` : "/explore"}
        label={part ? inLocale(system.name, locale) : t("allSystems")}
      />
      {part ? <PartDetail part={part} /> : <SystemOverview system={system} />}
    </div>
  );
}

function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="flex w-fit items-center gap-1 text-muted-foreground text-sm hover:text-foreground"
    >
      <ChevronLeft className="size-4" />
      {label}
    </Link>
  );
}

function resolvePath(path: string[] = []) {
  const [systemId, partId, ...rest] = path;
  const system = systemId ? findSystem(systemId) : undefined;
  const part = partId ? findPart(partId) : undefined;

  const isUnknownSystem = systemId && !system;
  const isUnknownPart = partId && part?.systemId !== systemId;
  if (isUnknownSystem || isUnknownPart || rest.length > 0) notFound();

  return { system, part };
}
