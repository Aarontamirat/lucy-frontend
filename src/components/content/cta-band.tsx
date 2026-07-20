import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Cta } from '@/types/cms';

export function CtaBand({ content, variant = 'light' }: { content?: Cta; variant?: 'light' | 'dark' }) {
  if (!content) return null;
  const dark = variant === 'dark';
  return <section className={`overflow-hidden rounded-3xl px-7 py-10 sm:px-10 sm:py-12 ${dark ? 'bg-[var(--ink)]' : 'border border-[var(--border)] bg-[var(--surface-muted)]'}`}><div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end"><div><p className={`eyebrow ${dark ? 'text-[var(--accent-soft)]' : ''}`}>{content.eyebrow}</p><h2 className={`mt-3 max-w-2xl font-serif text-3xl font-bold tracking-tight sm:text-4xl ${dark ? 'text-white' : 'text-[var(--ink)]'}`}>{content.title}</h2>{content.description ? <p className={`mt-4 max-w-xl leading-7 ${dark ? 'text-white/70' : 'text-[var(--ink-muted)]'}`}>{content.description}</p> : null}</div><Link href={content.href} className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition hover:-translate-y-0.5 ${dark ? 'bg-white text-[var(--ink)]' : 'bg-[var(--action)] text-white'}`}>{content.label}<ArrowRight className="size-4" /></Link></div></section>;
}
