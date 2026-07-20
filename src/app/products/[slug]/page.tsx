import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { getProduct } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { RichText } from '@/components/content/rich-text';

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const product = await getProduct(slug); return product ? pageMetadata(product.seo, product.name, product.shortDescription) : {}; }
export default async function ProductPage({ params }: Props) { const { slug } = await params; const product = await getProduct(slug); if (!product) notFound(); const schema = { '@context': 'https://schema.org', '@type': 'Service', name: product.name, description: product.shortDescription, provider: { '@type': 'InsuranceAgency', name: 'Lucy Insurance S.C.' }, areaServed: { '@type': 'Country', name: 'Ethiopia' } }; return <><PageIntro title={product.name} summary={product.shortDescription} image={product.image} trail={[{ label: 'Insurance', href: '/products' }]} /><section className="shell grid gap-12 py-16 lg:grid-cols-[1fr_.72fr] lg:py-20"><div><RichText value={product.description} /><Link href="/quote" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[var(--action)] px-6 text-sm font-bold text-white transition hover:bg-[var(--action-hover)]">Request a quote<ArrowRight className="size-4" /></Link></div>{product.coverageHighlights?.length ? <aside className="rounded-2xl bg-[var(--surface-muted)] p-7"><h2 className="font-serif text-2xl font-bold text-[var(--ink)]">Coverage highlights</h2><ul className="mt-6 space-y-4">{product.coverageHighlights.map((highlight) => <li key={highlight} className="flex gap-3 text-sm leading-6 text-[var(--ink-muted)]"><Check className="mt-0.5 size-4 shrink-0 text-[var(--action)]" />{highlight}</li>)}</ul></aside> : null}</section><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /></>; }
