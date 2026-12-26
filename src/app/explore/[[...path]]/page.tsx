import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findPart, findSystem, parts, systems } from "@/data/parts";
import { PartDetail } from "@/features/parts/part-detail";
import { SystemGrid } from "@/features/parts/system-grid";
import { SystemOverview } from "@/features/parts/system-overview";

type ExplorePageProps = PageProps<"/explore/[[...path]]">;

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
  return { title: part?.name ?? system?.name ?? "Parça kılavuzu" };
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

  return (
    <div className="space-y-4">
      <BackLink
        href={part ? `/explore/${system.id}` : "/explore"}
        label={part ? system.name : "Tüm sistemler"}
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
