import type { Metadata } from 'next';
import { getContentPage, getFaqs } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { FaqList } from '@/components/content/faq-list';

export async function generateMetadata(): Promise<Metadata> { const page = await getContentPage('faq'); return page ? pageMetadata(page.seo, page.title, page.summary) : {}; }
export default async function FaqPage() { const [page, faqs] = await Promise.all([getContentPage('faq'), getFaqs()]); if (!page) return null; const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) }; return <><PageIntro title={page.title} summary={page.summary} image={page.heroImage} /><section className="shell max-w-4xl py-16 lg:py-20"><FaqList faqs={faqs} /></section><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /></>; }
