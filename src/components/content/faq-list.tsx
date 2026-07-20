import type { Faq } from '@/types/cms';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { RichText } from './rich-text';

export function FaqList({ faqs }: { faqs: Faq[] }) {
  if (!faqs.length) return null;
  return <Accordion type="single" collapsible className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6">{faqs.slice(0, 5).map((faq) => <AccordionItem key={faq.documentId} value={faq.documentId}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent><RichText value={faq.answer} /></AccordionContent></AccordionItem>)}</Accordion>;
}
