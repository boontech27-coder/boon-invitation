import { Link } from 'react-router-dom';

/** Boon Tech brand mark — gold monogram tile + wordmark. */
export default function Logo({ dark = false, compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Boon Tech Digital Cards — Home">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-gold font-display text-xl font-bold text-ink-950 shadow-soft">
        B
      </span>
      {!compact && (
        <span className="leading-tight">
          <span
            className={`block font-display text-lg font-bold tracking-tight ${
              dark ? 'text-white' : 'text-ink-950'
            }`}
          >
            Boon Tech
          </span>
          <span
            className={`block text-[10px] font-semibold uppercase tracking-[0.22em] ${
              dark ? 'text-gold-300' : 'text-gold-600'
            }`}
          >
            Digital Cards
          </span>
        </span>
      )}
    </Link>
  );
}
