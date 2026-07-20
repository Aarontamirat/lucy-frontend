import type { Metadata } from 'next';
import { getContentPage, getFormConfiguration } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { CmsForm } from '@/components/forms/cms-form';

export async function generateMetadata(): Promise<Metadata> { const page = await getContentPage('quote'); return page ? pageMetadata(page.seo, page.title, page.summary) : {}; }
export default async function QuotePage() { const [page, form] = await Promise.all([getContentPage('quote'), getFormConfiguration('quote-request')]); if (!page) return null; return <><PageIntro title={page.title} summary={page.summary} image={page.heroImage} /><section className="shell max-w-4xl py-16 lg:py-20">{form ? <CmsForm form={form} /> : null}</section></>; }
