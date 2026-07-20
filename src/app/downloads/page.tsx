import type { Metadata } from 'next';
import { getContentPage, getDownloads } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { DownloadList } from '@/components/downloads/download-list';

export async function generateMetadata(): Promise<Metadata> { const page = await getContentPage('downloads'); return page ? pageMetadata(page.seo, page.title, page.summary) : {}; }
export default async function DownloadsPage() { const [page, downloads] = await Promise.all([getContentPage('downloads'), getDownloads()]); if (!page) return null; return <><PageIntro title={page.title} summary={page.summary} image={page.heroImage} /><section className="shell max-w-4xl py-16 lg:py-20"><DownloadList downloads={downloads} /></section></>; }
