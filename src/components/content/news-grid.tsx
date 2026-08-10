import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NewsArticle } from "@/types/cms";
import { mediaUrl } from "@/lib/media";
import { formatDate } from "@/lib/utils";

export function NewsGrid({ articles }: { articles: NewsArticle[] }) {
  if (!articles.length) return null;
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {articles.slice(0, 3).map((article) => {
        const image = mediaUrl(article.coverImage);
        return (
          <article
            key={article.documentId}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            <div className="relative aspect-[16/9] overflow-hidden bg-[linear-gradient(135deg,var(--card-art-start),var(--card-art-end))]">
              {image ? (
                <Image
                  src={image}
                  alt={article.coverImage?.alternativeText || article.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              ) : null}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--action)]">
                {article.category} · {formatDate(article.publishedOn)}
              </p>
              <h3 className="mt-3 font-serif text-xl font-bold text-[var(--ink)]">
                {article.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--ink-muted)]">
                {article.excerpt}
              </p>
              <Link
                href={`/news/${article.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)] transition hover:text-[var(--action)]">
                {article.title}
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
