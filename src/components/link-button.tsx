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

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

export function LinkButton({
  variant = 'primary',
  size = 'medium',
  className,
  ...props
}: LinkButtonProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
