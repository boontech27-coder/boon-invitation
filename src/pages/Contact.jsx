import { useState } from 'react';
import { Clock, Mail, MapPin, Send } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { api } from '../lib/api';
import { isValidEmail } from '../lib/validation';
import { useToast } from '../context/ToastContext';

const subjects = [
  'General question',
  'Templates',
  'Premium & payments',
  'Technical support',
  'Business inquiry',
];

const contactInfo = [
  { icon: Mail, title: 'Email us', lines: ['hello@boontech.com'] },
  { icon: MapPin, title: 'Location', lines: ['Addis Ababa, Ethiopia'] },
  { icon: Clock, title: 'Response time', lines: ['We usually reply within 1–2 business days'] },
];

export default function Contact() {
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: subjects[0], message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10)
      next.message = 'Please write a message of at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await api.sendContactMessage(form);
      toast.success('Message sent. We will get back to you soon.');
      setForm({ name: '', email: '', subject: subjects[0], message: '' });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Contact"
        title="We'd Love to Hear From You"
        description="Questions about templates, premium access or your designs? Send us a message and our team will help."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {contactInfo.map((item) => (
            <Card key={item.title} className="flex items-start gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-semibold text-ink-950">{item.title}</h3>
                {item.lines.map((line) => (
                  <p key={line} className="mt-0.5 text-sm text-ink-500">
                    {line}
                  </p>
                ))}
              </div>
            </Card>
          ))}
          <Card className="bg-ink-950 p-5 text-white">
            <h3 className="font-display text-lg font-semibold">Prefer email?</h3>
            <p className="mt-1 text-sm text-ink-300">
              Reach us directly at{' '}
              <a
                href="mailto:hello@boontech.com"
                className="font-medium text-gold-300 transition hover:text-gold-200"
              >
                hello@boontech.com
              </a>
            </p>
          </Card>
        </div>

        <Card className="p-6 sm:p-8 lg:col-span-3">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label="Full name"
                name="name"
                value={form.name}
                onChange={update('name')}
                error={errors.name}
                placeholder="Your name"
                autoComplete="name"
              />
              <Input
                label="Email address"
                name="email"
                type="email"
                value={form.email}
                onChange={update('email')}
                error={errors.email}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div className="mt-5">
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-ink-800">
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                value={form.subject}
                onChange={update('subject')}
                className="h-11 w-full rounded-xl border border-ink-200 bg-white px-3.5 text-sm transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
              >
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink-800">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={update('message')}
                placeholder="How can we help?"
                aria-invalid={Boolean(errors.message)}
                className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm transition placeholder:text-ink-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/40 ${
                  errors.message ? 'border-red-400' : 'border-ink-200'
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                  {errors.message}
                </p>
              )}
            </div>
            <Button type="submit" size="lg" loading={submitting} className="mt-6 w-full sm:w-auto">
              <Send className="h-4 w-4" aria-hidden="true" /> Send Message
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
