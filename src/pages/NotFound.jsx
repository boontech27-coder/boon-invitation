import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import { buttonStyles } from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="font-display text-8xl font-bold text-gradient-gold sm:text-9xl">404</span>
      <h1 className="mt-4 font-display text-3xl font-bold text-ink-950">Page not found</h1>
      <p className="mt-3 max-w-md leading-relaxed text-ink-500">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you
        back to creating something beautiful.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
          <Home className="h-4 w-4" aria-hidden="true" /> Go Home
        </Link>
        <Link to="/templates" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
          Browse Templates <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
