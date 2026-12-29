import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import { categories } from '../../data/categories';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/templates', label: 'Templates' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
  { to: '/login', label: 'Login' },
  { to: '/register', label: 'Create Account' },
];

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed text-ink-400">
            Create beautiful invitations, cards and certificates online — no design experience
            needed.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-ink-400">
            <ShieldCheck className="h-4 w-4 text-gold-400" aria-hidden="true" />
            Secure &amp; private by design
          </p>
        </div>

        <nav aria-label="Quick links">
          <h3 className="font-display text-base font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition hover:text-gold-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Categories">
          <h3 className="font-display text-base font-semibold text-white">Categories</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.slice(0, 6).map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/templates?category=${category.slug}`}
                  className="transition hover:text-gold-300"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/categories"
                className="inline-flex items-center gap-1 font-medium text-gold-400 transition hover:text-gold-300"
              >
                View all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-base font-semibold text-white">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-400">
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <a href="mailto:hello@boontech.com" className="transition hover:text-gold-300">
                hello@boontech.com
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span>Addis Ababa, Ethiopia</span>
            </li>
          </ul>
          <Link
            to="/admin/login"
            className="mt-6 inline-block text-xs font-medium text-ink-500 transition hover:text-gold-300"
          >
            Admin access
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-ink-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Boon Tech Digital Cards. All rights reserved.</p>
          <p>Choose Template → Enter Information → Customize → Download or Share</p>
        </div>
      </div>
    </footer>
  );
}
