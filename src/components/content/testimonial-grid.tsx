import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/types/cms";

export function TestimonialGrid({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  if (!testimonials.length) return null;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {testimonials.slice(0, 2).map((item) => (
        <figure
          key={item.documentId}
          className="rounded-2xl bg-[var(--surface-muted)] p-6 sm:p-8">
          <Quote className="size-7 text-[var(--action)]" aria-hidden="true" />
          <blockquote className="mt-6 font-serif text-xl font-semibold leading-8 text-[var(--ink)]">
            “{item.quote}”
          </blockquote>
          <figcaption className="mt-7 flex items-center justify-between gap-4">
            <span>
              <span className="block text-sm font-bold text-[var(--ink)]">
                {item.name}
              </span>
              <span className="mt-1 block text-xs text-[var(--ink-muted)]">
                {[item.role, item.company].filter(Boolean).join(" · ")}
              </span>
            </span>
            <span
              className="flex text-[var(--accent)]"
              aria-label={`${item.rating ?? 5} out of 5`}>
              {Array.from({ length: item.rating ?? 5 }, (_, index) => (
                <Star key={index} className="size-3.5 fill-current" />
              ))}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
