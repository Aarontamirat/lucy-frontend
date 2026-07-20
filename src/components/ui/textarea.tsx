import * as React from 'react';
import { cn } from '@/lib/utils';

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(({ className, ...props }, ref) => (
  <textarea className={cn('flex min-h-28 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] outline-none transition placeholder:text-[var(--ink-muted)] focus:border-[var(--action)] focus:ring-4 focus:ring-[var(--focus-ring-soft)] disabled:cursor-not-allowed disabled:opacity-50', className)} ref={ref} {...props} />
));
Textarea.displayName = 'Textarea';
export { Textarea };
