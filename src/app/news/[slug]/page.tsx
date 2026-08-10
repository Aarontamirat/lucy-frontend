import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getNewsArticle } from "@/lib/strapi";
import { pageMetadata } from "@/lib/metadata";
import { mediaUrl } from "@/lib/media";
import { Reveal } from "@/components/motion/reveal";
import { RichText } from "@/components/content/rich-text";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsArticle(slug);
  return article
    ? pageMetadata(article.seo, article.title, article.excerpt)
    : {};
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getNewsArticle(slug);

  if (!article) notFound();

  const bgImage = article.coverImage ? mediaUrl(article.coverImage) : null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedOn,
    publisher: { "@type": "Organization", name: "Lucy Insurance S.C." },
  };

  return (
    <>
      {/* Immersive Editorial Article Hero Section */}
      <section className="relative min-h-[45vh] flex items-center overflow-hidden bg-(--ink) py-20 lg:py-28">
        {/* Background Image / Premium Fallback Background */}
        {bgImage ? (
          <div className="absolute inset-0 w-full h-full z-0">
            <Image
              src={bgImage}
              alt={article.title}
              fill
              priority
              className="object-cover object-center transform scale-102 transition-transform duration-1000"
            />
            {/* Cinematic Overlay Mask layers for absolute text contrast */}
            <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-transparent mix-blend-multiply" />
            <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/30" />
          </div>
        ) : (
          <div className="absolute inset-0 w-full h-full z-0 bg-[radial-gradient(circle_at_30%_30%,#1a365d,var(--ink))]">
            <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
          </div>
        )}

        {/* Hero Content Layer */}
        <div className="shell relative z-10 w-full text-white">
          <div className="max-w-4xl">
            {/* Modern Breadcrumb Navigation */}
            <Reveal>
              <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60 mb-6">
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
                <span className="opacity-40">/</span>
                <Link href="/news" className="hover:text-white transition">
                  News
                </Link>
                <span className="opacity-40">/</span>
                <span className="text-white font-bold truncate max-w-50 sm:max-w-xs">
                  {article.title}
                </span>
              </nav>
            </Reveal>

            {/* Dynamic Metadata Badge */}
            <Reveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                {article.category} &middot; {formatDate(article.publishedOn)}
              </span>
            </Reveal>

            <Reveal delay={0.15}>
              <h1 className="mt-6 font-serif text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.15]">
                {article.title}
              </h1>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Main Editorial Article Body */}
      <article className="shell max-w-4xl py-12 lg:py-20">
        {/* Lead Excerpt */}
        {article.excerpt ? (
          <Reveal>
            <p className="mb-10 text-xl font-light leading-relaxed text-(--ink) border-l-4 border-(--action) pl-6 italic">
              {article.excerpt}
            </p>
          </Reveal>
        ) : null}

        {/* Inline Featured News Image */}
        {bgImage ? (
          <Reveal delay={0.1}>
            <figure className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-xl border border-black/5 mb-12">
              <Image
                src={bgImage}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover object-center transform scale-101 hover:scale-105 transition-transform duration-700 ease-out"
              />
            </figure>
          </Reveal>
        ) : null}

        {/* Rich Text Content */}
        <Reveal delay={0.15}>
          <div className="prose prose-neutral dark:prose-invert max-w-none text-(--ink) leading-relaxed prose-headings:font-serif prose-headings:font-bold prose-a:text-[var(--action)] hover:prose-a:text-[var(--action-hover)]">
            <RichText value={article.content} />
          </div>
        </Reveal>
      </article>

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
