import type { Metadata } from 'next';
import { getContentPage, getFormConfiguration, getHomePage } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { ClaimsJourney } from '@/components/content/claims-journey';
import { CmsForm } from '@/components/forms/cms-form';

export async function generateMetadata(): Promise<Metadata> { const page = await getContentPage('claims'); return page ? pageMetadata(page.seo, page.title, page.summary) : {}; }
export default async function ClaimsPage() { const [page, home, form] = await Promise.all([getContentPage('claims'), getHomePage(), getFormConfiguration('claim-request')]); if (!page) return null; return <><PageIntro title={page.title} summary={page.summary} image={page.heroImage} /><section className="bg-[var(--ink)]"><div className="shell py-16 lg:py-20">{home?.claimsHeading ? <p className="eyebrow text-[var(--accent-soft)]">{home.claimsHeading.eyebrow}</p> : null}{home?.claimsHeading?.title ? <h2 className="mt-3 max-w-2xl font-serif text-3xl font-bold text-white">{home.claimsHeading.title}</h2> : null}<div className="mt-10"><ClaimsJourney steps={home?.claimsSteps} /></div></div></section><section className="shell max-w-4xl py-16 lg:py-20">{form ? <CmsForm form={form} /> : null}</section></>; }
