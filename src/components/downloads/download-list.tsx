import { Download as DownloadIcon, FileText, ExternalLink } from "lucide-react";
import type { Download } from "@/types/cms";
import { mediaUrl } from "@/lib/media";
import { formatDate } from "@/lib/utils";

export function DownloadList({ downloads }: { downloads: Download[] }) {
  if (!downloads.length)
    return (
      <p className="text-[var(--ink-muted)]">
        No documents have been published yet.
      </p>
    );
  return (
    <div className="space-y-3">
      {downloads.map((item) => {
        const href = item.externalUrl || mediaUrl(item.document);
        return (
          <article
            key={item.documentId}
            className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--action)]">
                <FileText className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--action)]">
                  {item.category.replaceAll("-", " ")}
                </p>
                <h2 className="mt-1 font-serif text-lg font-bold text-[var(--ink)]">
                  {item.title}
                </h2>
                {item.description ? (
                  <p className="mt-1 text-sm leading-6 text-[var(--ink-muted)]">
                    {item.description}
                  </p>
                ) : null}
                {item.publishedOn ? (
                  <p className="mt-2 text-xs text-[var(--ink-muted)]">
                    {formatDate(item.publishedOn)}
                  </p>
                ) : null}
              </div>
            </div>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-sm font-bold text-[var(--ink)] transition hover:border-[var(--ink)]">
                {item.externalUrl ? (
                  <ExternalLink className="size-4" />
                ) : (
                  <DownloadIcon className="size-4" />
                )}
                {item.title}
              </a>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
