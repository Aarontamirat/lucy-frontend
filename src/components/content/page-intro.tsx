import Image from "next/image";
import type { StrapiMedia } from "@/types/cms";
import { Breadcrumbs } from "./breadcrumbs";
import { mediaUrl } from "@/lib/media";

export function PageIntro({
  title,
  summary,
  image,
  trail = [],
}: {
  title: string;
  summary?: string;
  image?: StrapiMedia | null;
  trail?: { label: string; href?: string }[];
}) {
  const imageUrl = mediaUrl(image);
  return (
    <section className="relative overflow-hidden border-b border-(--border) bg-(--surface)">
      <div className="shell relative grid gap-8 py-14 lg:grid-cols-[1fr_.56fr] lg:items-end lg:py-20">
        <div>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, ...trail, { label: title }]}
          />
          <h1 className="max-w-3xl font-serif text-4xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
            {title}
          </h1>
          {summary ? (
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--ink-muted)]">
              {summary}
            </p>
          ) : null}
        </div>
        {imageUrl ? (
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <Image
              src={imageUrl}
              alt={image?.alternativeText || title}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="hidden aspect-[16/10] rounded-2xl bg-[radial-gradient(circle_at_25%_30%,color-mix(in_srgb,var(--action)_25%,transparent),transparent_25%),linear-gradient(135deg,var(--card-art-start),var(--card-art-end))] lg:block"
          />
        )}
      </div>
    </section>
  );
}
