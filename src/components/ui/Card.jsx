/** Simple white card surface with soft shadow. Set `hover` for a lift effect. */
export default function Card({ className = '', hover = false, children }) {
  return (
    <div
      className={`rounded-2xl border border-ink-100 bg-white shadow-soft ${
        hover ? 'transition duration-300 hover:-translate-y-1 hover:shadow-lift' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
