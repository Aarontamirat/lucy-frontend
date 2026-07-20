import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-[var(--action)] text-white hover:-translate-y-0.5 hover:bg-[var(--action-hover)]',
        secondary: 'bg-white text-[var(--ink)] hover:-translate-y-0.5 hover:bg-[var(--surface-muted)]',
        outline: 'border border-[var(--border-strong)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--surface-muted)]',
        ghost: 'bg-transparent text-[var(--ink)] hover:bg-[var(--surface-muted)]',
        link: 'h-auto min-h-0 rounded-none px-0 py-0 text-[var(--action)] underline-offset-4 hover:underline'
      },
      size: { default: 'h-11', sm: 'h-9 px-3 text-xs', lg: 'h-12 px-6 text-base', icon: 'h-11 w-11 px-0' }
    },
    defaultVariants: { variant: 'default', size: 'default' }
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = 'Button';

export { Button, buttonVariants };
