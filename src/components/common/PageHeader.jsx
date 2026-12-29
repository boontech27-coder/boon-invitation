import Badge from '../ui/Badge';

/** Consistent header block used at the top of content pages. */
export default function PageHeader({ eyebrow, title, description, align = 'center' }) {
  const alignClass = align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left';
  return (
    <div className={`flex max-w-3xl flex-col ${alignClass}`}>
      {eyebrow && <Badge className="mb-4">{eyebrow}</Badge>}
      <h1 className="font-display text-4xl font-bold tracking-tight text-ink-950 sm:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-500 sm:text-lg">{description}</p>
      )}
    </div>
  );
}
