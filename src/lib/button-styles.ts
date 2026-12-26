const base =
  'inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-medium tracking-tight transition-colors duration-200';

const variants = {
  primary: 'border border-foreground bg-foreground text-background hover:border-gray-90 hover:bg-gray-90',
  secondary: 'border border-foreground bg-background text-foreground hover:bg-gray-12',
};

const sizes = {
  compact: 'h-10 px-3 text-sm sm:px-4',
  small: 'h-10 px-4 text-sm',
  medium: 'h-11 px-5 text-sm',
};

export interface ButtonStyleOptions {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

export const buttonStyles = ({ variant = 'primary', size = 'medium' }: ButtonStyleOptions) =>
  `${base} ${variants[variant]} ${sizes[size]}`;
