import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  getFaqs,
  getHomePage,
  getNews,
  getPartners,
  getProducts,
  getTestimonials,
} from "@/lib/strapi";
import { mediaUrls } from "@/lib/media";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/content/section-heading";
import { ProductCard } from "@/components/content/product-card";
import { FeatureGrid } from "@/components/content/feature-grid";
import { TestimonialGrid } from "@/components/content/testimonial-grid";
import { NewsGrid } from "@/components/content/news-grid";
import { FaqList } from "@/components/content/faq-list";
import { CtaBand } from "@/components/content/cta-band";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import ClaimsContainer from "@/components/content/claims-container";
import { PartnersMarquee } from "@/components/content/partners-marquee";
import { HeroCarousel } from "@/components/content/hero-carousel";

export const dynamic = "force-dynamic";

export default async function Home() {
  console.log("Homepage is rendering");

  // await new Promise((resolve) => setTimeout(resolve, 4000));

  const [home, products, testimonials, articles, faqs, partners] =
    await Promise.all([
      getHomePage(),
      getProducts(),
      getTestimonials(),
      getNews(),
      getFaqs(),
      getPartners(),
    ]);

  if (!home) {
    return (
      <div className="shell py-32 text-center">
        <p className="text-(--ink-muted) font-medium tracking-wide">
          Website content is being prepared.
        </p>
      </div>
    );
  }

  // Extract array of images from Strapi hero component
  const heroImages = mediaUrls(home.hero.image);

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
      {/* Immersive Hero Section */}
      <section className="relative min-h-[80vh] font-sans flex items-center overflow-hidden bg-(--ink) py-20 lg:py-32 xl:py-40">
        {/* Background Image Carousel or Gradient Fallback */}
        {heroImages.length > 0 ? (
          <HeroCarousel
            images={heroImages}
            alt={home.hero.imageAlt || home.hero.title}
          />
        ) : (
          <div className="absolute inset-0 w-full h-full z-0 bg-[radial-gradient(circle_at_30%_30%,#1a365d,var(--ink))]">
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />
          </div>
        )}

        {/* Hero Content Layer */}
        <div className="shell relative z-10 w-full text-white">
          <div className="max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                {home.hero.eyebrow}
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-6 font-sans text-5xl font-extrabold tracking-normal text-white sm:text-5xl lg:text-6xl leading-[1.1]">
                {home.hero.title}
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 text-lg md:text-xl leading-relaxed text-white/80 max-w-2xl font-medium">
                {home.hero.description}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href={home.hero.primaryCtaHref}
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-(--action) px-8 text-sm font-bold text-white transition-all shadow-lg shadow-(--action)/20 hover:-translate-y-0.5 hover:bg-(--action-hover)">
                  {home.hero.primaryCtaLabel}
                  <ArrowRight className="size-4" />
                </Link>

                {home.hero.secondaryCtaLabel && home.hero.secondaryCtaHref ? (
                  <Link
                    href={home.hero.secondaryCtaHref}
                    className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/50">
                    {home.hero.secondaryCtaLabel}
                  </Link>
                ) : null}
              </div>
            </Reveal>

            {home.hero.trustNote ? (
              <Reveal delay={0.4}>
                <p className="mt-8 flex items-center gap-2.5 text-sm font-medium text-white/70">
                  <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="size-3.5" />
                  </span>
                  {home.hero.trustNote}
                </p>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* Floating Statistics Track */}
      {home.statistics?.length ? (
        <div className="relative z-20 -mt-12 md:-mt-16 shell">
          <div className="grid grid-cols-2 gap-y-8 divide-y divide-(--border)/60 bg-(--surface) border border-(--border) rounded-3xl p-6 shadow-2xl md:grid-cols-4 md:divide-x md:divide-y-0 md:p-8 backdrop-blur-md">
            {home.statistics.map((stat, index) => (
              <Reveal
                key={stat.label}
                delay={index * 0.05}
                className="flex flex-col justify-center text-center px-4 first:pt-0 pt-6 md:pt-0">
                <span className="font-sans text-4xl font-black tracking-tight text-(--ink) lg:text-5xl">
                  <AnimatedCounter value={stat.value} />
                </span>
                <span className="mt-2 text-xs font-extrabold uppercase tracking-widest text-(--ink)">
                  {stat.label}
                </span>
                {stat.detail ? (
                  <span className="mt-1.5 text-xs text-(--ink-muted) max-w-45 mx-auto font-medium">
                    {stat.detail}
                  </span>
                ) : null}
              </Reveal>
            ))}
          </div>
        </div>
      ) : null}

      {/* Smooth Scroll Partners Section */}
      <PartnersMarquee partners={partners} />

      {/* Featured Products */}
      <section className="shell py-24 lg:py-32">
        <div className="flex flex-col items-center text-center mb-12">
          <SectionHeading content={home.productsHeading} />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product, index) => (
            <Reveal key={product.documentId} delay={index * 0.06}>
              <div className="h-full transition-transform duration-300 hover:-translate-y-1">
                <ProductCard product={product} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Premium Core Offerings / Why Choose Us */}
      <section className="bg-linear-to-b from-(--surface-muted) to-(--surface) border-y border-(--border) py-24 lg:py-32">
        <div className="shell">
          <div className="mb-14">
            <SectionHeading content={home.whyHeading} />
          </div>
          <FeatureGrid features={home.whyFeatures} />
        </div>
      </section>

      {/* Premium Claims Journey Progression Track */}
      <ClaimsContainer home={home} />

      {/* Social Proof / Testimonials */}
      <section className="shell py-24 lg:py-32">
        <div className="mb-14 text-center md:text-left">
          <SectionHeading content={home.testimonialsHeading} />
        </div>
        <TestimonialGrid testimonials={testimonials} />
      </section>

      {/* Insights & News */}
      <section className="bg-(--surface-muted) border-t border-(--border) py-24 lg:py-32">
        <div className="shell">
          <div className="mb-14">
            <SectionHeading content={home.newsHeading} />
          </div>
          <NewsGrid articles={articles} />
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="shell py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] items-start">
          <div className="sticky top-24">
            <SectionHeading content={home.faqHeading} />
          </div>
          <div className="bg-(--surface-muted) p-6 md:p-8 rounded-3xl border border-(--border)">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      {/* Dual CTA Conversion Section */}
      <section className="shell flex flex-col gap-6 pb-24 lg:pb-32">
        <div className="transform transition-all duration-300 hover:shadow-xl rounded-3xl overflow-hidden">
          <CtaBand content={home.branchCta} />
        </div>
        <div className="transform transition-all duration-300 hover:shadow-xl rounded-3xl overflow-hidden">
          <CtaBand content={home.finalCta} variant="dark" />
        </div>
      </section>

      {/* Structured SEO Schema Data */}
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
