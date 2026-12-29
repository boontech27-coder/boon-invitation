import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import Logo from '../components/layout/Logo';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { isValidEmail } from '../lib/validation';

export default function AdminLogin() {
  const { adminLogin, loading } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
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
      await adminLogin({ email: form.email, password: form.password });
      toast.success('Admin access granted.');
    } catch (err) {
      setFormError(err.message);
      toast.error(err.message);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-ink-950 px-4 py-12">
      <div className="w-full max-w-md animate-fade-up">
        <div className="mb-8 flex justify-center">
          <Logo dark />
        </div>
        <div className="rounded-3xl border border-white/10 bg-ink-900 p-8 shadow-lift">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-gold text-ink-950">
            <ShieldCheck className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-center font-display text-2xl font-bold text-white">
            Admin Access
          </h1>
          <p className="mt-2 text-center text-sm text-ink-400">
            Restricted area — authorized administrators only.
          </p>

          {formError && (
            <div
              className="mt-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
              role="alert"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="[&_label]:text-ink-200">
              <Input
                label="Admin email"
                name="email"
                type="email"
                icon={Mail}
                value={form.email}
                onChange={update('email')}
                error={errors.email}
                placeholder="admin@boontech.com"
                autoComplete="username"
              />
            </div>
            <div className="[&_label]:text-ink-200">
              <PasswordInput
                label="Password"
                name="password"
                value={form.password}
                onChange={update('password')}
                error={errors.password}
                placeholder="Admin password"
                autoComplete="current-password"
              />
            </div>
            <Button type="submit" size="lg" loading={loading} className="w-full">
              Sign In as Admin
            </Button>
          </form>
        </div>
        <Link
          to="/"
          className="mt-6 flex items-center justify-center gap-2 text-sm text-ink-400 transition hover:text-gold-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to website
        </Link>
      </div>
    </div>
  );
}
