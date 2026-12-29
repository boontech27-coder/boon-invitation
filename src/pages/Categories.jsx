import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import CategoryCard from '../components/common/CategoryCard';
import { buttonStyles } from '../components/ui/Button';
import { categories } from '../data/categories';

export default function Categories() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Categories"
        title="Browse by Category"
        description="Twelve categories covering weddings, schools, students, certificates and celebrations — each with templates ready to personalize."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>

      <div className="mt-14 rounded-3xl border border-gold-200 bg-gold-100/50 px-6 py-10 text-center">
        <h2 className="font-display text-2xl font-bold text-ink-950">
          Looking for something specific?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-500">
          Tell us what you need — our team can help you find or create the right design.
        </p>
        <Link to="/contact" className={`${buttonStyles({ variant: 'primary' })} mt-6`}>
          Contact Us <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
