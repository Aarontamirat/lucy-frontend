import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  getFaqs,
  getHomePage,
  getNews,
  getProducts,
  getTestimonials,
} from "@/lib/strapi";
import { mediaUrl } from "@/lib/media";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/content/section-heading";
import { ProductCard } from "@/components/content/product-card";
import { FeatureGrid } from "@/components/content/feature-grid";
import { ClaimsJourney } from "@/components/content/claims-journey";
import { TestimonialGrid } from "@/components/content/testimonial-grid";
import { NewsGrid } from "@/components/content/news-grid";
import { FaqList } from "@/components/content/faq-list";
import { CtaBand } from "@/components/content/cta-band";

export default async function Home() {
  console.log("Homepage is rendering");

  const [home, products, testimonials, articles, faqs] = await Promise.all([
    getHomePage(),
    getProducts(),
    getTestimonials(),
    getNews(),
    getFaqs(),
  ]);
  if (!home)
    return (
      <div className="shell py-24">
        <p className="text-[var(--ink-muted)]">
          Website content is being prepared.
        </p>
      </div>
    );
  const heroImage = mediaUrl(home.hero.image);
  const faqSchema = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--surface)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,color-mix(in_srgb,var(--action)_12%,transparent),transparent_28rem)]"
        />
        <div className="shell relative grid min-h-[600px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
          <Reveal>
            <p className="eyebrow">{home.hero.eyebrow}</p>
            <h1 className="mt-4 max-w-2xl font-serif text-5xl font-bold tracking-[-0.04em] text-[var(--ink)] sm:text-6xl lg:text-7xl">
              {home.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--ink-muted)]">
              {home.hero.description}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={home.hero.primaryCtaHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--action)] px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[var(--action-hover)]"
              >
                {home.hero.primaryCtaLabel}
                <ArrowRight className="size-4" />
              </Link>
              {home.hero.secondaryCtaLabel && home.hero.secondaryCtaHref ? (
                <Link
                  href={home.hero.secondaryCtaHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-6 text-sm font-bold text-[var(--ink)] transition hover:bg-[var(--surface-muted)]"
                >
                  {home.hero.secondaryCtaLabel}
                </Link>
              ) : null}
            </div>
            {home.hero.trustNote ? (
              <p className="mt-8 flex items-center gap-2 text-sm text-[var(--ink-muted)]">
                <CheckCircle2 className="size-4 text-[var(--action)]" />
                {home.hero.trustNote}
              </p>
            ) : null}
          </Reveal>
          <Reveal
            delay={0.12}
            className="relative mx-auto w-full max-w-xl lg:mx-0"
          >
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[linear-gradient(135deg,#dcecff,#f4f9ff_55%,#e5eef8)] p-6 shadow-[var(--card-shadow)] dark:bg-[linear-gradient(135deg,#102a47,#0b1d31_55%,#15395d)]">
              {heroImage ? (
                <Image
                  src={heroImage}
                  alt={home.hero.imageAlt || home.hero.title}
                  fill
                  priority
                  className="object-cover"
                />
              ) : (
                <>
                  <div className="absolute -right-16 -top-14 size-72 rounded-full border-[38px] border-white/60 dark:border-white/5" />
                  <div className="absolute bottom-8 left-8 grid size-48 place-items-center rounded-full border border-white/70 bg-white/55 backdrop-blur dark:border-white/10 dark:bg-white/5">
                    <ShieldCheck
                      className="size-20 text-[var(--action)]"
                      strokeWidth={1.2}
                    />
                  </div>
                  <div className="absolute right-7 top-8 size-28 rounded-2xl border border-white/80 bg-white/60 shadow-lg backdrop-blur dark:border-white/10 dark:bg-[#0e2239]/80" />
                  <div className="absolute bottom-8 right-7 h-14 w-40 rounded-2xl bg-[var(--ink)]" />
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {home.statistics?.length ? (
        <section className="border-y border-[var(--border)] bg-[var(--surface)]">
          <div className="shell grid divide-y divide-[var(--border)] md:grid-cols-4 md:divide-x md:divide-y-0">
            {home.statistics.map((stat) => (
              <Reveal key={stat.label} className="py-7 text-center md:px-4">
                <p className="font-serif text-3xl font-bold tracking-tight text-[var(--ink)]">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-bold text-[var(--ink)]">
                  {stat.label}
                </p>
                {stat.detail ? (
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    {stat.detail}
                  </p>
                ) : null}
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <section className="shell py-20 lg:py-28">
        <SectionHeading content={home.productsHeading} />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product, index) => (
            <Reveal key={product.documentId} delay={index * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[var(--surface-muted)]">
        <div className="shell py-20 lg:py-28">
          <SectionHeading content={home.whyHeading} />
          <div className="mt-10">
            <FeatureGrid features={home.whyFeatures} />
          </div>
        </div>
      </section>

      <section className="bg-[var(--ink)]">
        <div className="shell py-20 lg:py-28">
          <SectionHeading content={home.claimsHeading} inverse />
          <div className="mt-10">
            <ClaimsJourney steps={home.claimsSteps} />
          </div>
        </div>
      </section>

      <section className="shell py-20 lg:py-28">
        <SectionHeading content={home.testimonialsHeading} />
        <div className="mt-10">
          <TestimonialGrid testimonials={testimonials} />
        </div>
      </section>

      <section className="bg-[var(--surface-muted)]">
        <div className="shell py-20 lg:py-28">
          <SectionHeading content={home.newsHeading} />
          <div className="mt-10">
            <NewsGrid articles={articles} />
          </div>
        </div>
      </section>

      <section className="shell py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading content={home.faqHeading} />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="shell pb-5">
        <CtaBand content={home.branchCta} />
      </section>
      <section className="shell py-5 pb-20 lg:pb-28">
        <CtaBand content={home.finalCta} variant="dark" />
      </section>
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
    </>
  );
}
