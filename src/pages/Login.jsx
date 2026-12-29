import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Lock, Mail, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import Logo from '../components/layout/Logo';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { isValidEmail } from '../lib/validation';

const perks = [
  { icon: Sparkles, text: 'Save and edit your designs anytime' },
  { icon: ShieldCheck, text: 'Your information stays private and secure' },
  { icon: Smartphone, text: 'Access your designs on any device' },
];

export default function Login() {
  const { login, loading } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const update = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setFormError('');
  };

  const validate = () => {
    const next = {};
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.password) next.password = 'Please enter your password.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    try {
      await login({ email: form.email, password: form.password });
      toast.success('Welcome back!');
    } catch (err) {
      setFormError(err.message);
      toast.error(err.message);
    }
  };

  return (
    <div className="grid min-h-[calc(100vh-72px)] lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-ink-950 p-12 lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl"
        />
        <Logo dark />
        <div className="relative">
          <h2 className="font-display text-4xl font-bold leading-tight text-white">
            Welcome back to <span className="text-gradient-gold">Boon Tech</span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-ink-300">
            Log in to continue designing, download your cards and manage your invitations.
          </p>
          <ul className="mt-8 space-y-4">
            {perks.map((perk) => (
              <li key={perk.text} className="flex items-center gap-3 text-sm text-ink-200">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gold-300">
                  <perk.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {perk.text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-ink-500">
          Boon Tech Digital Cards — Create Beautiful Invitations, Cards &amp; Certificates Online.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md animate-fade-up">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h1 className="font-display text-3xl font-bold text-ink-950">
            Log in to your account
          </h1>
          <p className="mt-2 text-sm text-ink-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold text-gold-700 hover:text-gold-600">
              Create one free
            </Link>
          </p>

          {formError && (
            <div
              className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              role="alert"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <Input
              label="Email address"
              name="email"
              type="email"
              icon={Mail}
              value={form.email}
              onChange={update('email')}
              error={errors.email}
              placeholder="you@example.com"
              autoComplete="email"
            />
            <PasswordInput
              label="Password"
              name="password"
              value={form.password}
              onChange={update('password')}
              error={errors.password}
              placeholder="Your password"
              autoComplete="current-password"
            />
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-ink-600">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={update('remember')}
                  className="h-4 w-4 rounded border-ink-300 accent-gold-600"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() =>
                  toast.info('Password reset will be available when accounts launch.')
                }
                className="font-medium text-gold-700 hover:text-gold-600"
              >
                Forgot password?
              </button>
            </div>
            <Button type="submit" size="lg" loading={loading} className="w-full">
              Log In
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
