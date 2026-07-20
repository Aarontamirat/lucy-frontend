import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness, MapPin } from 'lucide-react';
import type { Career } from '@/types/cms';
import { formatDate } from '@/lib/utils';

export function CareerList({ careers }: { careers: Career[] }) {
  const openCareers = careers.filter((career) => career.isOpen);
  if (!openCareers.length) return <p className="rounded-2xl bg-[var(--surface-muted)] p-6 text-[var(--ink-muted)]">There are no open opportunities at this time.</p>;
  return <div className="space-y-4">{openCareers.map((career) => <article key={career.documentId} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"><div className="flex flex-col justify-between gap-6 md:flex-row"><div><p className="eyebrow">{career.employmentType}</p><h2 className="mt-2 font-serif text-2xl font-bold text-[var(--ink)]">{career.title}</h2><div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--ink-muted)]"><span className="inline-flex items-center gap-2"><MapPin className="size-4 text-[var(--action)]" />{career.location}</span>{career.experience ? <span className="inline-flex items-center gap-2"><BriefcaseBusiness className="size-4 text-[var(--action)]" />{career.experience}</span> : null}</div><p className="mt-4 max-w-3xl text-sm leading-6 text-[var(--ink-muted)]">{career.description}</p>{career.deadline ? <p className="mt-4 text-xs font-semibold text-[var(--ink-muted)]">Application deadline: {formatDate(career.deadline)}</p> : null}</div><Link href="/careers#apply" className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--action)] px-5 text-sm font-bold text-white transition hover:bg-[var(--action-hover)]">{career.title}<ArrowRight className="size-4" /></Link></div></article>)}</div>;
}
