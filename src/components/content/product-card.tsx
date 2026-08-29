import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/cms";
import { mediaUrl } from "@/lib/media";
import { ContentIcon } from "@/components/icons/content-icon";
import { DynamicIcon } from "../site/dynamic-icon";

export function ProductCard({ product }: { product: Product }) {
  const image = mediaUrl(product.image);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[var(--card-shadow)]">
      {image ? (
        <Image
          src={image}
          alt={product.image?.alternativeText || product.name}
          width={640}
          height={400}
          className="mb-6 aspect-[16/9] w-full rounded-xl object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="mb-6 flex aspect-[16/9] items-end rounded-xl bg-[linear-gradient(135deg,var(--card-art-start),var(--card-art-end))] p-5">
          <span className="flex size-11 items-center justify-center rounded-xl bg-white/90 text-[var(--action)] shadow-sm">
            <DynamicIcon
              name={product.icon}
              custom="LuShieldCheck"
              className="size-5"
            />
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--action)]">
          {product.category}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
          {product.name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-[var(--ink-muted)]">
          {product.shortDescription}
        </p>
        <Link
          href={`/products/${product.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)] outline-none transition hover:text-[var(--action)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]">
          {product.name}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
