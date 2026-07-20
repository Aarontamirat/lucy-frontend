import type { Metadata } from 'next';
import { getCareers, getContentPage, getFormConfiguration } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { CareerList } from '@/components/careers/career-list';
import { CmsForm } from '@/components/forms/cms-form';

export async function generateMetadata(): Promise<Metadata> { const page = await getContentPage('careers'); return page ? pageMetadata(page.seo, page.title, page.summary) : {}; }
export default async function CareersPage() { const [page, careers, form] = await Promise.all([getContentPage('careers'), getCareers(), getFormConfiguration('career-application')]); if (!page) return null; return <><PageIntro title={page.title} summary={page.summary} image={page.heroImage} /><section className="shell py-16 lg:py-20"><CareerList careers={careers} /></section><section id="apply" className="bg-[var(--surface-muted)]"><div className="shell max-w-4xl py-16 lg:py-20">{form ? <CmsForm form={form} /> : null}</div></section></>; }
