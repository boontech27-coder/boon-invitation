import { Loader2 } from 'lucide-react';

export default function Spinner({ className = 'h-6 w-6' }) {
  return <Loader2 className={`animate-spin text-gold-600 ${className}`} aria-hidden="true" />;
}

/** Full-area loading state used for route transitions and async sections. */
export function LoadingState({ message = 'Loading…' }) {
  return (
    <div
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3 py-16"
      role="status"
      aria-live="polite"
    >
      <Spinner className="h-8 w-8" />
      <p className="text-sm text-ink-500">{message}</p>
    </div>
  );
}
