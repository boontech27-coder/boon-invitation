import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Mail, User } from 'lucide-react';
import Logo from '../components/layout/Logo';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { isValidEmail } from '../lib/validation';

function passwordStrength(password) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return score;
}

const strengthLabels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
const strengthColors = ['bg-red-500', 'bg-red-400', 'bg-amber-400', 'bg-gold-500', 'bg-emerald-500'];

const steps = [
  'Choose a template for your occasion',
  'Enter your information — the design updates instantly',
  'Customize text, colors, fonts and images',
  'Download high-quality files or share a digital link',
];

export default function Register() {
  const { register, loading } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: false,
  });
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
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (form.password.length < 8) next.password = 'Password must be at least 8 characters.';
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.';
    if (!form.agree) next.agree = 'Please accept the Terms of Service.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    try {
      await register({ name: form.name.trim(), email: form.email, password: form.password });
      toast.success('Account created. Welcome to Boon Tech!');
    } catch (err) {
      setFormError(err.message);
      toast.error(err.message);
    }
  };

  const strength = passwordStrength(form.password);

  return (
    <div className="grid min-h-[calc(100vh-72px)] lg:grid-cols-2">
      {/* Form panel */}
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md animate-fade-up">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h1 className="font-display text-3xl font-bold text-ink-950">
            Create your free account
          </h1>
          <p className="mt-2 text-sm text-ink-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-gold-700 hover:text-gold-600">
              Log in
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
              label="Full name"
              name="name"
              icon={User}
              value={form.name}
              onChange={update('name')}
              error={errors.name}
              placeholder="Your full name"
              autoComplete="name"
            />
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
            <div>
              <PasswordInput
                label="Password"
                name="password"
                value={form.password}
                onChange={update('password')}
                error={errors.password}
                placeholder="At least 8 characters"
                autoComplete="new-password"
              />
              {form.password && (
                <div className="mt-2">
                  <div className="flex gap-1.5" aria-hidden="true">
                    {[1, 2, 3, 4].map((index) => (
                      <span
                        key={index}
                        className={`h-1.5 flex-1 rounded-full ${
                          index <= strength ? strengthColors[strength] : 'bg-ink-100'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 text-xs text-ink-500">
                    Password strength:{' '}
                    <span className="font-semibold text-ink-700">{strengthLabels[strength]}</span>
                  </p>
                </div>
              )}
            </div>
            <PasswordInput
              label="Confirm password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={update('confirmPassword')}
              error={errors.confirmPassword}
              placeholder="Repeat your password"
              autoComplete="new-password"
            />
            <div>
              <label className="flex items-start gap-2.5 text-sm text-ink-600">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={update('agree')}
                  className="mt-0.5 h-4 w-4 rounded border-ink-300 accent-gold-600"
                />
                <span>
                  I agree to the <span className="font-medium text-gold-700">Terms of Service</span>{' '}
                  and <span className="font-medium text-gold-700">Privacy Policy</span>.
                </span>
              </label>
              {errors.agree && (
                <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                  {errors.agree}
                </p>
              )}
            </div>
            <Button type="submit" size="lg" loading={loading} className="w-full">
              Create Account
            </Button>
          </form>
        </div>
      </div>

      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-ink-950 p-12 lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl"
        />
        <Logo dark />
        <div className="relative">
          <h2 className="font-display text-4xl font-bold leading-tight text-white">
            Start creating in <span className="text-gradient-gold">minutes</span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-ink-300">
            One free account gives you access to every tool on the platform.
          </p>
          <ol className="mt-8 space-y-4">
            {steps.map((step, index) => (
              <li key={step} className="flex items-center gap-3 text-sm text-ink-200">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-gold font-display text-sm font-bold text-ink-950">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <p className="relative text-xs text-ink-500">
          Boon Tech Digital Cards — Create Beautiful Invitations, Cards &amp; Certificates Online.
        </p>
      </div>
    </div>
  );
}
