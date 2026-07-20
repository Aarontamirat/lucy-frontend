'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import type { ComponentProps } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Accordion = AccordionPrimitive.Root;
export const AccordionItem = ({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>) => <AccordionPrimitive.Item className={cn('border-b border-[var(--border)]', className)} {...props} />;
export const AccordionTrigger = ({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger className={cn('group flex flex-1 items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[var(--ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]', className)} {...props}>
      {children}<ChevronDown aria-hidden="true" className="size-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-data-[state=open]:rotate-180" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
);
export const AccordionContent = ({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Content>) => (
  <AccordionPrimitive.Content className="overflow-hidden text-sm text-[var(--ink-muted)] data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down" {...props}>
    <div className={cn('pb-5 leading-7', className)}>{children}</div>
  </AccordionPrimitive.Content>
);
