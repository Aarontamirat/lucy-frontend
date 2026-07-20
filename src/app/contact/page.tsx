import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { getContentPage, getFormConfiguration, getSiteSettings } from '@/lib/strapi';
import { pageMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/content/page-intro';
import { CmsForm } from '@/components/forms/cms-form';

export async function generateMetadata(): Promise<Metadata> { const page = await getContentPage('contact'); return page ? pageMetadata(page.seo, page.title, page.summary) : {}; }
export default async function ContactPage() { const [page, form, settings] = await Promise.all([getContentPage('contact'), getFormConfiguration('contact-request'), getSiteSettings()]); if (!page) return null; return <><PageIntro title={page.title} summary={page.summary} image={page.heroImage} /><section className="shell grid gap-8 py-16 lg:grid-cols-[.75fr_1.25fr] lg:py-20"><aside className="rounded-2xl bg-[var(--surface-muted)] p-7"><h2 className="font-serif text-2xl font-bold text-[var(--ink)]">{settings?.headOfficeName}</h2><div className="mt-6 space-y-4 text-sm leading-6 text-[var(--ink-muted)]">{settings?.address ? <p className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-[var(--action)]" />{settings.address}</p> : null}{settings?.phone ? <a href={`tel:${settings.phone.replace(/\s/g, '')}`} className="flex gap-3 font-semibold text-[var(--ink)]"><Phone className="size-4 shrink-0 text-[var(--action)]" />{settings.phone}</a> : null}{settings?.email ? <a href={`mailto:${settings.email}`} className="flex gap-3 font-semibold text-[var(--ink)]"><Mail className="size-4 shrink-0 text-[var(--action)]" />{settings.email}</a> : null}</div></aside>{form ? <CmsForm form={form} /> : null}</section></>; }
