import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getProduct } from "@/lib/strapi";
import { pageMetadata } from "@/lib/metadata";
import { mediaUrl } from "@/lib/media";
import { Reveal } from "@/components/motion/reveal";
import { RichText } from "@/components/content/rich-text";
import { DynamicIcon } from "@/components/site/dynamic-icon";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  return product
    ? pageMetadata(product.seo, product.name, product.shortDescription)
    : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) notFound();

  const bgImage = product.image ? mediaUrl(product.image) : null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: product.name,
    description: product.shortDescription,
    icon: product.icon,
    provider: { "@type": "InsuranceAgency", name: "Lucy Insurance S.C." },
    areaServed: { "@type": "Country", name: "Ethiopia" },
  };

  return (
    <>
      {/* Immersive Product Page Hero Section */}
      <section className="relative min-h-[45vh] flex items-center overflow-hidden bg-(--ink) py-20 lg:py-28">
        {/* Background Image / Premium Fallback Background */}
        {bgImage ? (
          <div className="absolute inset-0 w-full h-full z-0">
            <Image
              src={bgImage}
              alt={product.name}
              fill
              priority
              className="object-cover object-center transform scale-102 transition-transform duration-1000"
            />
            {/* Cinematic Overlay Mask layers for guaranteed text contrast */}
            <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/50 to-transparent mix-blend-multiply" />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-black/20" />
          </div>
        ) : (
          <div className="absolute inset-0 w-full h-full z-0 bg-[radial-gradient(circle_at_30%_30%,#1a365d,var(--ink))]">
            <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />
          </div>
        )}

        {/* Hero Content Layer */}
        <div className="shell relative z-10 w-full text-white">
          <div className="max-w-3xl">
            {/* Modern Breadcrumb Navigation */}
            <Reveal>
              <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60 mb-6">
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
                <span className="opacity-40">/</span>
                <Link href="/products" className="hover:text-white transition">
                  Insurance
                </Link>
                <span className="opacity-40">/</span>
                <span className="text-white font-bold">{product.name}</span>
              </nav>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.15]">
                {product.name}
              </h1>
            </Reveal>

            {product.shortDescription ? (
              <Reveal delay={0.2}>
                <p className="mt-5 text-base md:text-lg leading-relaxed text-white/80 max-w-2xl font-light">
                  {product.shortDescription}
                </p>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* Premium Content & Sidebar Layout */}
      <section className="shell grid gap-12 py-24 lg:grid-cols-[1fr_.72fr] lg:gap-16 lg:py-32">
        <Reveal className="flex flex-col justify-between items-start">
          <div className="prose prose-neutral dark:prose-invert max-w-none text-(--ink) leading-relaxed">
            <RichText value={product.description} />
          </div>

          <Link
            href="/quote"
            className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-(--action) px-8 text-sm font-bold text-white transition-all shadow-lg shadow-(--action)/20 hover:-translate-y-0.5 hover:bg-(--action-hover)">
            Request a quote
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>

        {product.coverageHighlights?.length ? (
          <Reveal delay={0.1}>
            <aside className="rounded-3xl bg-(--surface-muted) border border-(--border) p-8 shadow-sm lg:sticky lg:top-24">
              <div className="flex items-center gap-2">
                <DynamicIcon
                  name={product.icon}
                  custom="LuShieldCheck"
                  className="size-5"
                />
                <h2 className="font-serif text-2xl font-bold tracking-tight text-(--ink)">
                  Coverage highlights
                </h2>
              </div>
              <div className="mt-4 h-1 w-12 rounded-full bg-(--action)" />

              <ul className="mt-8 space-y-5">
                {product.coverageHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3.5 text-sm leading-6 text-(--ink-muted) font-medium">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-(--action)/10 text-(--action) mt-0.5">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        ) : null}
      </section>

      {/* Structured SEO Schema Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
