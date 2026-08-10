import type { Metadata } from "next";
import Image from "next/image";
import { getContentPage, getFormConfiguration } from "@/lib/strapi";
import { pageMetadata } from "@/lib/metadata";
import { mediaUrl } from "@/lib/media";
import { Reveal } from "@/components/motion/reveal";
import { CmsForm } from "@/components/forms/cms-form";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContentPage("quote");
  return page ? pageMetadata(page.seo, page.title, page.summary) : {};
}

export default async function QuotePage() {
  const [page, form] = await Promise.all([
    getContentPage("quote"),
    getFormConfiguration("quote-request"),
  ]);

  if (!page) return null;

  const bgImage = page.heroImage ? mediaUrl(page.heroImage) : null;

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
            {/* Cinematic Overlay Mask for absolute text contrast */}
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
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                Request a Quote
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-5 font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.15]">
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

      {/* Modernized Interactive Form Workspace */}
      <section className="shell max-w-4xl py-24 lg:py-32">
        {form ? (
          <Reveal delay={0.1}>
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 md:p-10 shadow-xl transition-all duration-300 hover:shadow-2xl">
              <div className="mb-8 border-b border-[var(--border)] pb-6">
                <h2 className="text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
                  Provide Your Information
                </h2>
                <p className="text-xs md:text-sm text-[var(--ink-muted)] mt-1">
                  Please complete the steps below. Our underwriting team will
                  review your submission and generate your custom coverage
                  estimate.
                </p>
              </div>

              <CmsForm form={form} />
            </div>
          </Reveal>
        ) : null}
      </section>
    </>
  );
}
