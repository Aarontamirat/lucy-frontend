import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getContentPage } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { RichText } from '@/components/content/rich-text';
import { FeatureGrid } from '@/components/content/feature-grid';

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
  const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: '/' }, { '@type': 'ListItem', position: 2, name: page.title }] };
  return <><PageIntro title={page.title} summary={page.summary} image={page.heroImage} /><div className="shell space-y-10 py-16 lg:space-y-14 lg:py-20">{page.sections?.map((section, index) => {
    if (section.__component === 'content.rich-text') return <section key={index} className="mx-auto max-w-3xl"><p className="eyebrow">{section.eyebrow}</p>{section.heading ? <h2 className="mt-3 font-serif text-3xl font-bold text-[var(--ink)]">{section.heading}</h2> : null}<div className="mt-5"><RichText value={section.body} /></div></section>;
    if (section.__component === 'content.feature-grid') return <section key={index}><div className="max-w-2xl">{section.heading?.eyebrow ? <p className="eyebrow">{section.heading.eyebrow}</p> : null}{section.heading?.title ? <h2 className="mt-3 font-serif text-3xl font-bold text-[var(--ink)]">{section.heading.title}</h2> : null}{section.heading?.description ? <p className="mt-4 text-[var(--ink-muted)]">{section.heading.description}</p> : null}</div><div className="mt-8"><FeatureGrid features={section.features} /></div></section>;
    return <section key={index} className="rounded-3xl bg-[var(--ink)] p-8 sm:p-10"><h2 className="font-serif text-3xl font-bold text-white">{section.title}</h2><p className="mt-4 max-w-2xl leading-7 text-white/70">{section.description}</p>{section.label && section.href ? <Link href={section.href} className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[var(--ink)]">{section.label}<ArrowRight className="size-4" /></Link> : null}</section>;
  })}</div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} /></>;
}
