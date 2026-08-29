import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getLeadershipPage } from "@/lib/strapi";
import { pageMetadata } from "@/lib/metadata";
import { mediaUrl } from "@/lib/media";
import { Reveal } from "@/components/motion/reveal";
import { RichText } from "@/components/content/rich-text";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { slug } = await params;
    const page = await getLeadershipPage(slug);
    return page ? pageMetadata(page.seo, page.title, page.subtitle) : {};
  } catch (err) {
    console.error("⚠️ Metadata fetch failed:", err);
    return {};
  }
}

export default async function LeadershipSlugPage({ params }: Props) {
  const { slug } = await params;

  // Security guard: only allow executive-management or board-directors or organizational-structure
  if (
    slug !== "executive-management" &&
    slug !== "board-directors" &&
    slug !== "organizational-structure"
  ) {
    console.warn(`⚠️ Blocked unknown slug: ${slug}`);
    notFound();
  }

  let page = null;
  try {
    page = await getLeadershipPage(slug);
  } catch (err) {
    console.error(`❌ Strapi request threw an error for slug "${slug}":`, err);
  }

  // Debug log before throwing 404
  if (!page) {
    console.error(`❌ Strapi returned empty/null data for slug: "${slug}"`);
    notFound();
  }

  const teamImageUrl = page.image ? mediaUrl(page.image) : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "About Us", item: "/about" },
      { "@type": "ListItem", position: 3, name: page.title },
    ],
  };

  return (
    <>
      {/* Immersive Hero Section */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden bg-(--ink) py-20 lg:py-28">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_30%_30%,#1a365d,var(--ink))]">
          <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />
        </div>

        <div className="shell relative z-10 w-full text-white">
          <div className="max-w-3xl">
            {/* Breadcrumb Navigation */}
            <Reveal>
              <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60 mb-6">
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
                <span className="opacity-40">/</span>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
                <span className="opacity-40">/</span>
                <span className="text-white font-bold">{page.title}</span>
              </nav>
            </Reveal>

            {/* Page Title */}
            <Reveal delay={0.1}>
              <h1 className="font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.15]">
                {page.title}
              </h1>
            </Reveal>

            {/* Subtitle */}
            {page.subtitle ? (
              <Reveal delay={0.2}>
                <p className="mt-5 text-base md:text-lg leading-relaxed text-white/80 max-w-2xl font-light">
                  {page.subtitle}
                </p>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* Main Content & Image */}
      <section className="shell py-16 lg:py-24 space-y-12">
        {page.description && (
          <Reveal>
            <div className="prose prose-neutral dark:prose-invert max-w-3xl text-(--ink) leading-relaxed">
              <RichText value={page.description} />
            </div>
          </Reveal>
        )}

        {teamImageUrl ? (
          <Reveal delay={0.2}>
            <div className="relative w-full overflow-hidden rounded-3xl border border-(--border) bg-(--surface-muted) shadow-xl">
              <Image
                src={teamImageUrl}
                alt={`${page.title} - Lucy Insurance`}
                width={1920}
                height={1080}
                quality={95}
                priority
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>
          </Reveal>
        ) : null}
      </section>

      {/* Schema Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
