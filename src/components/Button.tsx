import { type ReactNode, type AnchorHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'gold' | 'ghost';

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
  external?: boolean;
}

const base =
  'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2';

const variants: Record<Variant, string> = {
  primary:
    'bg-neutral-900 text-white hover:bg-neutral-800 hover:shadow-lg hover:shadow-neutral-900/10',
  secondary:
    'bg-white text-neutral-900 border border-neutral-200 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-200/40',
  outline:
    'border border-neutral-300 text-neutral-700 hover:border-gold hover:text-gold',
  gold: 'bg-gold text-white hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/20',
  ghost: 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100',
};

const sizes: Record<string, string> = {
  sm: 'text-sm px-5 py-2.5',
  md: 'text-sm px-7 py-3',
  lg: 'text-base px-9 py-3.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  external,
  className = '',
  ...rest
}: Props) {
  return (
    <a
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...(external
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
