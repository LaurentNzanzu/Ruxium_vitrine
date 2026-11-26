import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center rounded-lg font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/50 disabled:pointer-events-none disabled:opacity-50';

    const variants = {
      primary:
        'bg-brand-navy text-white hover:bg-brand-blue active:bg-brand-navy shadow-xs',
      secondary:
        'bg-brand-surface text-brand-navy border border-brand-border hover:border-brand-blue/40 hover:bg-brand-surface-subtle shadow-xs',
      outline:
        'border border-brand-titanium/30 bg-transparent text-foreground hover:border-brand-blue hover:text-brand-blue',
      ghost:
        'bg-transparent hover:bg-brand-surface-subtle text-foreground hover:text-brand-blue',
    };

    const sizes = {
      sm: 'h-9 px-3.5 text-xs',
      md: 'h-11 px-5 text-sm',
      lg: 'h-12 px-7 text-base',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
