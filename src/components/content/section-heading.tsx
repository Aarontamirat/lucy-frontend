import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SectionHeading as SectionHeadingType } from "@/types/cms";

export function SectionHeading({
  content,
  inverse = false,
}: {
  content?: SectionHeadingType;
  inverse?: boolean;
}) {
  if (!content) return null;
  return (
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className={`eyebrow ${inverse ? "text-[var(--accent-soft)]" : ""}`}>
          {content.eyebrow}
        </p>
        <h2
          className={`mt-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl ${inverse ? "text-white" : "text-[var(--ink)]"}`}>
          {content.title}
        </h2>
        {content.description ? (
          <p
            className={`mt-4 max-w-xl text-base leading-7 ${inverse ? "text-white/70" : "text-[var(--ink-muted)]"}`}>
            {content.description}
          </p>
        ) : null}
      </div>
      {content.linkLabel && content.linkHref ? (
        <Link
          href={content.linkHref}
          className={`group inline-flex shrink-0 items-center gap-2 text-sm font-bold transition ${inverse ? "text-white" : "text-[var(--action)]"}`}>
          {content.linkLabel}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      ) : null}
    </div>
  );
}
