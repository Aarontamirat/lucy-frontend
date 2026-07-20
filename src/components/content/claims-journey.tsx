import type { ClaimStep } from '@/types/cms';

export function ClaimsJourney({ steps }: { steps?: ClaimStep[] }) {
  if (!steps?.length) return null;
  return <ol className="grid gap-4 md:grid-cols-3">{steps.map((step, index) => <li key={step.number} className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-6"><span className="font-serif text-5xl font-bold text-white/15">{step.number}</span>{index < steps.length - 1 ? <span aria-hidden="true" className="absolute -right-2 top-1/2 hidden size-4 rotate-45 border-r border-t border-white/30 md:block" /> : null}<h3 className="mt-8 font-serif text-xl font-bold text-white">{step.title}</h3><p className="mt-3 text-sm leading-6 text-white/70">{step.description}</p></li>)}</ol>;
}
