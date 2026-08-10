import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getContentPage } from "@/lib/strapi";
import { pageMetadata } from "@/lib/metadata";
import { mediaUrl } from "@/lib/media";
import { Reveal } from "@/components/motion/reveal";
import { RichText } from "@/components/content/rich-text";
import { FeatureGrid } from "@/components/content/feature-grid";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getContentPage(slug);
  return page ? pageMetadata(page.seo, page.title, page.summary) : {};
}

export default async function ContentPage({ params }: Props) {
  const { slug } = await params;
  const page = await getContentPage(slug);

  if (!page) notFound();

  const bgImage = page.heroImage ? mediaUrl(page.heroImage) : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: page.title },
    ],
  };

  return (
    <>
      {/* Immersive Inner Page Hero Section */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden bg-[var(--ink)] py-20 lg:py-28">
        {/* Background Image / Premium Fallback Background */}
        {bgImage ? (
          <div className="absolute inset-0 w-full h-full z-0">
            <Image
              src={bgImage}
              alt={page.title}
              fill
              priority
              className="object-cover object-center transform scale-102 transition-transform duration-1000"
            />
            {/* Cinematic Overlay Mask for absolute legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
          </div>
        ) : (
          <div className="absolute inset-0 w-full h-full z-0 bg-[radial-gradient(circle_at_30%_30%,#1a365d,var(--ink))]">
            <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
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
                <span className="text-white font-bold">{page.title}</span>
              </nav>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.15]">
                {page.title}
              </h1>
            </Reveal>

            {page.summary ? (
              <Reveal delay={0.2}>
                <p className="mt-5 text-base md:text-lg leading-relaxed text-white/80 max-w-2xl font-light">
                  {page.summary}
                </p>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* Modernized Dynamic Content Sections Tracking Block */}
      <div className="shell space-y-20 py-24 lg:space-y-28 lg:py-32">
        {page.sections?.map((section, index) => {
          // 1. Rich Text Section Redesign
          if (section.__component === "content.rich-text") {
            return (
              <Reveal key={index} delay={index * 0.05}>
                <section className="mx-auto max-w-3xl border-l-2 border-[var(--border)] pl-6 md:pl-10">
                  {section.eyebrow ? (
                    <p className="eyebrow text-[var(--action)] uppercase tracking-wider text-xs font-bold">
                      {section.eyebrow}
                    </p>
                  ) : null}
                  {section.heading ? (
                    <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                      {section.heading}
                    </h2>
                  ) : null}
                  <div className="mt-8 prose prose-neutral dark:prose-invert max-w-none text-[var(--ink)] leading-relaxed">
                    <RichText value={section.body} />
                  </div>
                </section>
              </Reveal>
            );
          }

          // 2. Feature Grid Section Redesign
          if (section.__component === "content.feature-grid") {
            return (
              <Reveal key={index} delay={index * 0.05}>
                <section className="w-full">
                  <div className="max-w-3xl mb-12">
                    {section.heading?.eyebrow ? (
                      <p className="eyebrow text-[var(--action)] uppercase tracking-wider text-xs font-bold">
                        {section.heading.eyebrow}
                      </p>
                    ) : null}
                    {section.heading?.title ? (
                      <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                        {section.heading.title}
                      </h2>
                    ) : null}
                    {section.heading?.description ? (
                      <p className="mt-4 text-base text-[var(--ink-muted)] leading-relaxed font-light">
                        {section.heading.description}
                      </p>
                    ) : null}
                    <div className="mt-4 h-1 w-12 rounded-full bg-[var(--action)]" />
                  </div>
                  <div className="bg-[var(--surface-muted)] p-6 md:p-10 rounded-3xl border border-[var(--border)]">
                    <FeatureGrid features={section.features} />
                  </div>
                </section>
              </Reveal>
            );
          }

          // 3. Fallback Interactive Dark CTA Banner Card Redesign
          return (
            <Reveal key={index} delay={index * 0.05}>
              <section className="relative overflow-hidden rounded-3xl bg-[var(--ink)] p-8 sm:p-12 lg:p-16 text-white border border-white/5 shadow-xl">
                {/* Decorative ambient light patch */}
                <div
                  aria-hidden="true"
                  className="absolute -right-20 -bottom-20 size-[350px] rounded-full bg-[var(--action)]/15 blur-[80px] pointer-events-none"
                />

                <div className="relative z-10 max-w-3xl">
                  <h2 className="font-serif text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {section.title}
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 font-light">
                    {section.description}
                  </p>

                  {section.label && section.href ? (
                    <div className="mt-8">
                      <Link
                        href={section.href}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[var(--ink)] transition-all transform hover:-translate-y-0.5 hover:bg-white/95 shadow-lg">
                        {section.label}
                        <ArrowRight className="size-4 text-[var(--action)]" />
                      </Link>
                    </div>
                  ) : null}
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>

      {/* Structured Breadcrumb Schema Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
