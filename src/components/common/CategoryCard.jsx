import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/** Card for one platform category — links into the filtered template library. */
export default function CategoryCard({ category }) {
  const Icon = category.icon;
  return (
    <Link
      to={`/templates?category=${category.slug}`}
      className="group flex flex-col rounded-2xl border border-ink-100 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent}`}
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="font-display text-lg font-semibold text-ink-950">{category.name}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-500">{category.description}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700">
        Browse templates
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
