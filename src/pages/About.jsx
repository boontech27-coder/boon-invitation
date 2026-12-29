import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Smartphone, Sparkles, Zap } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import { buttonStyles } from '../components/ui/Button';
import { categories } from '../data/categories';

const values = [
  {
    icon: Sparkles,
    title: 'Beautiful by Default',
    description: 'Every template is professionally designed, so your cards always look polished.',
  },
  {
    icon: ShieldCheck,
    title: 'Private & Secure',
    description: 'Your designs, photos and personal information stay protected.',
  },
  {
    icon: Smartphone,
    title: 'Any Device',
    description: 'Create on your phone, tablet or computer — designs sync everywhere.',
  },
  {
    icon: Zap,
    title: 'Fast & Simple',
    description: 'From template to download in minutes, with no design experience needed.',
  },
];

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="About Us"
        title="Design Beautiful Cards, Without the Designer"
        description="Boon Tech Digital Cards helps people, schools, companies and organizations create professional invitations, ID cards and certificates online."
      />

      {/* Story */}
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <Badge>Our Story</Badge>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink-950">
            Made for everyone, not just designers
          </h2>
          <p className="mt-4 leading-relaxed text-ink-500">
            Creating a beautiful invitation or certificate used to require expensive design
            software or hiring a designer. Boon Tech Digital Cards changes that: choose a
            professionally designed template, enter your information, and watch the design update
            instantly.
          </p>
          <p className="mt-4 leading-relaxed text-ink-500">
            Whether it&apos;s a wedding invitation, a school event invitation, a student ID card
            or a certificate of achievement, our platform handles the design work so you can focus
            on the occasion.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/templates" className={buttonStyles({ variant: 'primary' })}>
              Browse Templates <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/contact" className={buttonStyles({ variant: 'outline' })}>
              Talk to Us
            </Link>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl bg-ink-950 p-8 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold-500/20 blur-3xl"
          />
          <p className="relative font-display text-2xl font-medium leading-snug text-white sm:text-3xl">
            &ldquo;Choose Template → Enter Information → Customize Design →{' '}
            <span className="text-gradient-gold">Download or Share.</span>&rdquo;
          </p>
          <p className="relative mt-6 text-sm text-ink-300">
            The simple workflow behind every Boon Tech card.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mt-16">
        <h2 className="text-center font-display text-3xl font-bold text-ink-950">
          What we stand for
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <Card key={value.title} hover className="p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                <value.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink-950">{value.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{value.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* What you can create */}
      <div className="mt-16">
        <h2 className="text-center font-display text-3xl font-bold text-ink-950">
          What you can create
        </h2>
        <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/templates?category=${category.slug}`}
              className="rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-gold-500 hover:text-gold-700"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
