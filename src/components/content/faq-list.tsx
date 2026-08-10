import type { Faq } from "@/types/cms";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RichText } from "./rich-text";

interface FaqListProps {
  faqs: Faq[];
  limit?: number;
}

export function FaqList({ faqs, limit }: FaqListProps) {
  if (!faqs.length) return null;

  const displayedFaqs = limit ? faqs.slice(0, limit) : faqs;

  return (
    <Accordion
      type="single"
      collapsible
      className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 transition-all duration-300">
      {displayedFaqs.map((faq) => (
        <AccordionItem
          key={faq.documentId}
          value={faq.documentId}
          className="border-[var(--border)] last:border-b-0 py-1">
          <AccordionTrigger className="text-left font-serif text-base font-semibold text-[var(--ink)] hover:text-[var(--action)] transition-colors duration-300 py-4 hover:no-underline">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-[var(--ink-muted)] text-sm leading-relaxed pb-5 data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden transition-all duration-300">
            <div className="prose prose-neutral dark:prose-invert max-w-none pt-1">
              <RichText value={faq.answer} />
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
