import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getNewsArticle } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { RichText } from '@/components/content/rich-text';
import { formatDate } from '@/lib/utils';

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const article = await getNewsArticle(slug); return article ? pageMetadata(article.seo, article.title, article.excerpt) : {}; }
export default async function NewsArticlePage({ params }: Props) { const { slug } = await params; const article = await getNewsArticle(slug); if (!article) notFound(); const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.excerpt, datePublished: article.publishedOn, publisher: { '@type': 'Organization', name: 'Lucy Insurance S.C.' } }; return <><PageIntro title={article.title} summary={`${article.category} · ${formatDate(article.publishedOn)}`} image={article.coverImage} trail={[{ label: 'News', href: '/news' }]} /><article className="shell max-w-3xl py-16 lg:py-20"><p className="mb-6 text-lg leading-8 text-[var(--ink-muted)]">{article.excerpt}</p><RichText value={article.content} /></article><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /></>; }
