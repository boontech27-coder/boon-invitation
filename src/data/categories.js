import {
  Award,
  Briefcase,
  Cake,
  CreditCard,
  Gem,
  GraduationCap,
  HandHeart,
  Heart,
  HeartHandshake,
  MoonStar,
  PartyPopper,
  Trophy,
} from 'lucide-react';

/**
 * Platform categories (Phase 2 spec).
 * This is the single source of truth for category data — the same
 * slugs are seeded into the database (see supabase/migrations).
 */
export const categories = [
  {
    id: 'wedding-invitations',
    name: 'Wedding Invitations',
    slug: 'wedding-invitations',
    icon: Heart,
    description: 'Elegant wedding invitations with names, date, venue and photos.',
    accent: 'from-rose-100 to-gold-100 text-rose-600',
  },
  {
    id: 'school-invitations',
    name: 'School Invitations',
    slug: 'school-invitations',
    icon: GraduationCap,
    description: 'Official school event invitations with logos and event details.',
    accent: 'from-sky-100 to-indigo-100 text-sky-700',
  },
  {
    id: 'student-id-cards',
    name: 'Student ID Cards',
    slug: 'student-id-cards',
    icon: CreditCard,
    description: 'Professional student ID cards with photo, ID number and class.',
    accent: 'from-violet-100 to-purple-100 text-violet-700',
  },
  {
    id: 'certificates',
    name: 'Certificates',
    slug: 'certificates',
    icon: Award,
    description: 'Certificates of achievement, completion and recognition.',
    accent: 'from-amber-100 to-gold-100 text-amber-700',
  },
  {
    id: 'birthday-cards',
    name: 'Birthday Cards',
    slug: 'birthday-cards',
    icon: Cake,
    description: 'Fun birthday and celebration cards for all ages.',
    accent: 'from-pink-100 to-rose-100 text-pink-600',
  },
  {
    id: 'engagement-cards',
    name: 'Engagement Cards',
    slug: 'engagement-cards',
    icon: Gem,
    description: 'Engagement announcements and invitation cards.',
    accent: 'from-fuchsia-100 to-pink-100 text-fuchsia-600',
  },
  {
    id: 'anniversary-cards',
    name: 'Anniversary Cards',
    slug: 'anniversary-cards',
    icon: HeartHandshake,
    description: 'Anniversary celebration cards for couples and organizations.',
    accent: 'from-orange-100 to-amber-100 text-orange-600',
  },
  {
    id: 'business-invitations',
    name: 'Business Invitations',
    slug: 'business-invitations',
    icon: Briefcase,
    description: 'Corporate invitations, launches and business events.',
    accent: 'from-slate-100 to-sky-100 text-slate-700',
  },
  {
    id: 'event-invitations',
    name: 'Event Invitations',
    slug: 'event-invitations',
    icon: PartyPopper,
    description: 'General event invitations for any occasion.',
    accent: 'from-emerald-100 to-teal-100 text-emerald-700',
  },
  {
    id: 'religious-celebration-cards',
    name: 'Religious Celebration Cards',
    slug: 'religious-celebration-cards',
    icon: MoonStar,
    description: 'Cards for religious celebrations and holy occasions.',
    accent: 'from-indigo-100 to-violet-100 text-indigo-700',
  },
  {
    id: 'thank-you-cards',
    name: 'Thank You Cards',
    slug: 'thank-you-cards',
    icon: HandHeart,
    description: 'Warm thank-you cards for guests, donors and customers.',
    accent: 'from-lime-100 to-emerald-100 text-lime-700',
  },
  {
    id: 'congratulations-cards',
    name: 'Congratulations Cards',
    slug: 'congratulations-cards',
    icon: Trophy,
    description: 'Congratulation cards for achievements and milestones.',
    accent: 'from-yellow-100 to-amber-100 text-yellow-700',
  },
];

export function getCategoryBySlug(slug) {
  return categories.find((category) => category.slug === slug) || null;
}
