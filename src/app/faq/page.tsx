import type { Metadata } from "next";
import Image from "next/image";
import { getContentPage, getFaqs } from "@/lib/strapi";
import { pageMetadata } from "@/lib/metadata";
import { mediaUrl } from "@/lib/media";
import { Reveal } from "@/components/motion/reveal";
import { FaqList } from "@/components/content/faq-list";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContentPage("faq");
  return page ? pageMetadata(page.seo, page.title, page.summary) : {};
}

export default async function FaqPage() {
  const [page, faqs] = await Promise.all([getContentPage("faq"), getFaqs()]);

  if (!page) return null;

  const bgImage = page.heroImage ? mediaUrl(page.heroImage) : null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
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
            {/* Cinematic Overlay Mask for absolute contrast */}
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
                Help & Support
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

      {/* Modernized FAQ Accordion Workspace */}
      <section className="shell max-w-4xl py-24 lg:py-32">
        <Reveal>
          <div className="mb-12 border-b border-[var(--border)] pb-6">
            <h2 className="text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
              Frequently Asked Questions
            </h2>
            <p className="text-xs md:text-sm text-[var(--ink-muted)] mt-1">
              Find quick answers to common questions about our insurance
              policies, claims processing, and membership services.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-2 md:p-6 shadow-sm">
            <FaqList faqs={faqs} />
          </div>
        </Reveal>
      </section>

      {/* Structured FAQ Schema Data for rich Google snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
