import type { Metadata } from 'next';
import { getContentPage, getNews } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { NewsGrid } from '@/components/content/news-grid';

export async function generateMetadata(): Promise<Metadata> { const page = await getContentPage('news'); return page ? pageMetadata(page.seo, page.title, page.summary) : {}; }
export default async function NewsPage() { const [page, articles] = await Promise.all([getContentPage('news'), getNews()]); if (!page) return null; return <><PageIntro title={page.title} summary={page.summary} image={page.heroImage} /><section className="shell py-16 lg:py-20"><NewsGrid articles={articles} /></section></>; }
