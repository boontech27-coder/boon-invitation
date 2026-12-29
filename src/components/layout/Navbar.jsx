import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, LogIn, LogOut, Menu, UserPlus, X } from 'lucide-react';
import Logo from './Logo';
import { buttonStyles } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/templates', label: 'Templates' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-gold-100/60 text-gold-700'
        : 'text-ink-700 hover:bg-ink-100/70 hover:text-ink-950'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-lg px-3 py-2.5 text-base font-medium transition ${
      isActive ? 'bg-gold-100/60 text-gold-700' : 'text-ink-800 hover:bg-ink-100/70'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-soft backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              <Link to="/dashboard" className={buttonStyles({ variant: 'ghost', size: 'md' })}>
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" /> Dashboard
              </Link>
              <button onClick={logout} className={buttonStyles({ variant: 'outline', size: 'md' })}>
                <LogOut className="h-4 w-4" aria-hidden="true" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={buttonStyles({ variant: 'ghost', size: 'md' })}>
                <LogIn className="h-4 w-4" aria-hidden="true" /> Login
              </Link>
              <Link to="/register" className={buttonStyles({ variant: 'primary', size: 'md' })}>
                <UserPlus className="h-4 w-4" aria-hidden="true" /> Get Started
              </Link>
            </>
          )}
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-800 transition hover:bg-ink-100 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div className="animate-fade-in border-t border-ink-100 bg-white px-4 pb-6 pt-2 lg:hidden">
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.end} className={mobileLinkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-ink-100 pt-4">
            {user ? (
              <>
                <Link to="/dashboard" className={buttonStyles({ variant: 'primary', size: 'lg', className: 'w-full' })}>
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" /> Dashboard
                </Link>
                <button onClick={logout} className={buttonStyles({ variant: 'outline', size: 'lg', className: 'w-full' })}>
                  <LogOut className="h-4 w-4" aria-hidden="true" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className={buttonStyles({ variant: 'outline', size: 'lg', className: 'w-full' })}>
                  <LogIn className="h-4 w-4" aria-hidden="true" /> Login
                </Link>
                <Link to="/register" className={buttonStyles({ variant: 'primary', size: 'lg', className: 'w-full' })}>
                  <UserPlus className="h-4 w-4" aria-hidden="true" /> Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
