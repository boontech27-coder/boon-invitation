import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutTemplate, Search, X } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { buttonStyles } from '../components/ui/Button';
import { categories } from '../data/categories';

const selectClass =
  'h-11 rounded-xl border border-ink-200 bg-white px-3.5 text-sm text-ink-900 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/40';

/**
 * Template library (Phase 1 shell).
 * Search, category and free/premium filters are fully functional and
 * already operate on the template list — the list itself is populated
 * from the database in Phase 3.
 */
export default function Templates() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [type, setType] = useState('all');

  // Keep the filter in sync when arriving from a category card / footer link.
  useEffect(() => {
    const param = searchParams.get('category');
    if (param) setCategory(param);
  }, [searchParams]);

  // Phase 3 will load templates from the database. The library is
  // intentionally empty in Phase 1 — filters below already work.
  const templates = useMemo(() => [], []);

  const filtered = useMemo(
    () =>
      templates.filter((template) => {
        const matchesQuery =
          !query || template.name.toLowerCase().includes(query.toLowerCase());
        const matchesCategory = category === 'all' || template.category === category;
        const matchesType =
          type === 'all' || (type === 'premium' ? template.isPremium : !template.isPremium);
        return matchesQuery && matchesCategory && matchesType;
      }),
    [templates, query, category, type]
  );

  const activeCategory = categories.find((item) => item.slug === category);
  const hasFilters = query !== '' || category !== 'all' || type !== 'all';

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setType('all');
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Template Library"
        title="Choose Your Template"
        description="Browse professionally designed templates for every occasion. Search, filter by category, and start customizing in seconds."
      />

      {/* Filters */}
      <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft md:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search templates by name…"
            aria-label="Search templates"
            className="h-11 w-full rounded-xl border border-ink-200 bg-white pl-10 pr-3.5 text-sm transition placeholder:text-ink-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
          />
        </div>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Filter by category"
          className={selectClass}
        >
          <option value="all">All Categories</option>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
          aria-label="Filter by price type"
          className={selectClass}
        >
          <option value="all">Free &amp; Premium</option>
          <option value="free">Free only</option>
          <option value="premium">Premium only</option>
        </select>
        {hasFilters && (
          <button onClick={clearFilters} className={buttonStyles({ variant: 'ghost', size: 'md' })}>
            <X className="h-4 w-4" aria-hidden="true" /> Clear
          </button>
        )}
      </div>

      {activeCategory && (
        <p className="mt-4 text-sm text-ink-500">
          Showing templates for{' '}
          <span className="font-semibold text-ink-900">{activeCategory.name}</span>
        </p>
      )}

      <div className="mt-8">
        {filtered.length === 0 ? (
          <EmptyState
            icon={LayoutTemplate}
            title="New templates are on the way"
            description="Our design team is preparing the first collection for every category. In the meantime, explore the categories to see what's coming."
            action={
              <Link to="/categories" className={buttonStyles({ variant: 'primary' })}>
                Explore Categories
              </Link>
            }
          />
        ) : (
          <p className="text-sm text-ink-500">{filtered.length} templates found</p>
        )}
      </div>
    </div>
  );
}
