import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  LayoutTemplate,
  Palette,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Type,
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import { buttonStyles } from '../components/ui/Button';
import CategoryCard from '../components/common/CategoryCard';
import { categories } from '../data/categories';

const steps = [
  {
    icon: LayoutTemplate,
    title: 'Choose a Template',
    description: 'Pick from professionally designed templates for every occasion.',
  },
  {
    icon: Type,
    title: 'Enter Information',
    description: 'Add names, dates, venues and photos — the design updates instantly.',
  },
  {
    icon: Palette,
    title: 'Customize Design',
    description: 'Adjust text, colors, fonts and images with simple tools.',
  },
  {
    icon: Share2,
    title: 'Download or Share',
    description: 'Export high-quality files or publish a digital invitation link.',
  },
];

const trustItems = [
  { icon: ShieldCheck, label: 'Secure & private' },
  { icon: Smartphone, label: 'Works on any device' },
  { icon: Download, label: 'Instant downloads' },
];

export default function Home() {
  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-gold-200/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-ivory-200 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:px-8">
          <div className="mx-auto flex max-w-3xl animate-fade-up flex-col items-center text-center">
            <Badge>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Boon Tech Digital Cards
            </Badge>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink-950 sm:text-6xl">
              Create Beautiful <span className="text-gradient-gold">Invitations, Cards &amp; Certificates</span> Online
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg">
              Design wedding invitations, school invitations, student ID cards, certificates and
              celebration cards in minutes — no graphic design experience needed.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/templates" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                Browse Templates <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/categories" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
                Explore Categories
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-500">
              {trustItems.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Categories preview ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Badge>Popular Categories</Badge>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
              What will you create today?
            </h2>
            <p className="mt-2 max-w-xl leading-relaxed text-ink-500">
              From weddings to school events — every category has professionally designed templates
              ready to personalize.
            </p>
          </div>
          <Link to="/categories" className={buttonStyles({ variant: 'ghost' })}>
            View all categories <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="border-y border-ink-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge>How It Works</Badge>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
              Four simple steps
            </h2>
            <p className="mt-2 text-ink-500">
              Choose Template → Enter Information → Customize Design → Download or Share.
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-gold text-ink-950 shadow-soft">
                  <step.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="mt-4 block text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                  Step {index + 1}
                </span>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink-950">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink-950 px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to create your first card?
            </h2>
            <p className="mt-3 leading-relaxed text-ink-300">
              Join Boon Tech Digital Cards and start designing in minutes — free to browse, easy to
              personalize.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/register" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                Create Free Account
              </Link>
              <Link to="/templates" className={buttonStyles({ variant: 'light', size: 'lg' })}>
                Browse Templates
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
