import { Plus } from 'lucide-react';

export default function Disclosure({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="disclosure">
      {items.map(({ q, a }) => (
        <details key={q}>
          <summary>{q}<Plus size={20} aria-hidden="true" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
