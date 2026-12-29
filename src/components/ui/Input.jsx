import { forwardRef } from 'react';

/**
 * Reusable labeled text input with icon, error and hint states.
 * `rightElement` renders inside the field (e.g. password visibility toggle).
 */
const Input = forwardRef(function Input(
  { label, error, hint, id, icon: Icon, rightElement, className = '', ...props },
  ref
) {
  const inputId = id || props.name;
  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-ink-800">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-400"
            aria-hidden="true"
          />
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          className={`h-11 w-full rounded-xl border bg-white text-sm text-ink-950 transition placeholder:text-ink-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/40 ${
            Icon ? 'pl-10' : 'pl-3.5'
          } ${rightElement ? 'pr-11' : 'pr-3.5'} ${
            error ? 'border-red-400' : 'border-ink-200 hover:border-ink-300'
          }`}
          {...props}
        />
        {rightElement}
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-500">{hint}</p>
      ) : null}
    </div>
  );
});

export default Input;
