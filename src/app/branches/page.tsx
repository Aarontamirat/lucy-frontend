import type { Metadata } from 'next';
import { getBranches, getContentPage } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { BranchLocator } from '@/components/branches/branch-locator';

export async function generateMetadata(): Promise<Metadata> { const page = await getContentPage('branches'); return page ? pageMetadata(page.seo, page.title, page.summary) : {}; }
export default async function BranchesPage() { const [page, branches] = await Promise.all([getContentPage('branches'), getBranches()]); if (!page) return null; return <><PageIntro title={page.title} summary={page.summary} image={page.heroImage} /><section className="shell py-16 lg:py-20"><BranchLocator branches={branches} /></section></>; }
