import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

const base =
  'inline-flex select-none items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

const variants = {
  primary:
    'bg-gradient-gold text-ink-950 shadow-soft hover:-translate-y-px hover:shadow-lift active:translate-y-0',
  secondary: 'bg-ink-950 text-white shadow-soft hover:bg-ink-800',
  outline:
    'border border-ink-200 bg-white text-ink-900 hover:border-gold-500 hover:text-gold-700',
  ghost: 'text-ink-700 hover:bg-ink-100 hover:text-ink-950',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  light: 'bg-white text-ink-950 hover:bg-ivory-100',
};

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-base',
  icon: 'h-10 w-10',
};

/** Shared button class builder — used by <Button> and by <Link> styled as buttons. */
export function buttonStyles({ variant = 'primary', size = 'md', className = '' } = {}) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();
}

const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', loading = false, className = '', children, disabled, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={buttonStyles({ variant, size, className })}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
});

export default Button;
