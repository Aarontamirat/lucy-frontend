import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Cta } from "@/types/cms";

export function CtaBand({
  content,
  variant = "light",
}: {
  content?: Cta;
  variant?: "light" | "dark";
}) {
  if (!content) return null;

  // Renamed to avoid syntax collisions with Tailwind's global 'dark:' modifier
  const isDarkVariant = variant === "dark";

  return (
    <section
      className={`overflow-hidden rounded-3xl px-7 py-10 sm:px-10 sm:py-12 ${
        isDarkVariant
          ? "bg-[var(--footer-bg)] text-white"
          : "border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)]"
      }`}>
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p
            className={`eyebrow ${isDarkVariant ? "text-[var(--accent)]" : "text-[var(--action)]"}`}>
            {content.eyebrow}
          </p>
          <h2
            className={`mt-3 max-w-2xl font-serif text-3xl font-bold tracking-tight sm:text-4xl ${
              isDarkVariant ? "text-white" : "text-[var(--ink)]"
            }`}>
            {content.title}
          </h2>
          {content.description ? (
            <p
              className={`mt-4 max-w-xl leading-7 ${
                isDarkVariant ? "text-white/70" : "text-[var(--ink-muted)]"
              }`}>
              {content.description}
            </p>
          ) : null}
        </div>
        <Link
          href={content.href}
          className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition hover:-translate-y-0.5 ${
            isDarkVariant
              ? "bg-white text-[#0d1e36] hover:bg-white/90"
              : "bg-[var(--action)] text-white hover:bg-[var(--action-hover)]"
          }`}>
          {content.label}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
