import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-7">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--ink-muted)]">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {index ? (
              <ChevronRight aria-hidden="true" className="size-3.5" />
            ) : null}
            {item.href ? (
              <Link
                href={item.href}
                className="transition hover:text-[var(--ink)]">
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className="font-medium text-[var(--ink)]">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
