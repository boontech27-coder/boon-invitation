import { Component } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';
import { buttonStyles } from '../ui/Button';

/**
 * Catches render errors anywhere in the app and shows a friendly
 * recovery screen instead of a blank page.
 */
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // In production this would report to an error-tracking service.
    console.error('Boon Tech Digital Cards — unhandled error:', error, info);
  }

  handleReset = () => this.setState({ hasError: false });

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-ink-100 bg-white p-8 text-center shadow-lift">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <AlertTriangle className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold text-ink-950">Something went wrong</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">
            An unexpected error occurred. Please try again — if the problem continues, contact us
            at hello@boontech.com.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
            <button onClick={this.handleReset} className={buttonStyles({ variant: 'primary' })}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again
            </button>
            <Link to="/" className={buttonStyles({ variant: 'outline' })}>
              <Home className="h-4 w-4" aria-hidden="true" /> Go home
            </Link>
          </div>
        </div>
      </div>
    );
  }
}
