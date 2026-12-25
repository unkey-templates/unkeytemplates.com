import type { AnchorHTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

const base =
  'inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-medium leading-none tracking-tight transition-colors duration-200';

const variants = {
  primary: 'border border-foreground bg-foreground text-background hover:border-gray-90 hover:bg-gray-90',
  secondary: 'border border-foreground bg-background text-foreground hover:bg-gray-12',
};

const sizes = {
  small: 'h-10 px-4 text-sm',
  medium: 'h-11 px-5 text-sm',
};

interface ButtonStyleOptions {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

export function buttonStyles({ variant = 'primary', size = 'medium' }: ButtonStyleOptions = {}) {
  return cn(base, variants[variant], sizes[size]);
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement>, ButtonStyleOptions {
  href: string;
}

export function LinkButton({ variant, size, className, ...props }: LinkButtonProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    />
  );
}
