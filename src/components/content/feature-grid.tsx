import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Feature } from "@/types/cms";
import { ContentIcon } from "@/components/icons/content-icon";

export function FeatureGrid({ features }: { features?: Feature[] }) {
  if (!features?.length) return null;
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {features.map((feature) => {
        const content = (
          <>
            <span className="mb-8 flex size-11 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--action)]">
              <ContentIcon name={feature.icon} className="size-5" />
            </span>
            <h3 className="font-serif text-xl font-bold text-[var(--ink)]">
              {feature.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-[var(--ink-muted)]">
              {feature.description}
            </p>
            {feature.href ? (
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--action)]">
                {feature.title}
                <ArrowRight className="size-4" />
              </span>
            ) : null}
          </>
        );
        return feature.href ? (
          <Link
            key={feature.title}
            href={feature.href}
            className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 outline-none transition hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[var(--card-shadow)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]">
            {content}
          </Link>
        ) : (
          <div
            key={feature.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            {content}
          </div>
        );
      })}
    </div>
  );
}
