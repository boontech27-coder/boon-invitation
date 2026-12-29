const variants = {
  gold: 'border-gold-200 bg-gold-100 text-gold-700',
  ink: 'border-ink-900 bg-ink-900 text-white',
  outline: 'border-ink-200 bg-white text-ink-700',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  premium: 'border-transparent bg-gradient-gold text-ink-950',
};

export default function Badge({ variant = 'gold', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
