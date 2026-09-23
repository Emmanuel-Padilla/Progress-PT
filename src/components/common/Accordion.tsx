import { useId } from 'react';
import { Plus } from 'lucide-react';
interface AccordionItem { question: string; answer: string }
export function Accordion({ items }: { items: readonly AccordionItem[] }) {
  const id = useId();
  return <div className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-surface">
    {items.map((item, i) => <details key={item.question} name={id} open={i === 0} className="group">
      <summary className="cursor-pointer list-none px-6 py-5 [&::-webkit-details-marker]:hidden">
        <h3 className="flex items-center justify-between gap-4 font-heading text-base font-semibold text-text-primary">
          {item.question}<Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-700 transition-transform group-open:rotate-45 dark:text-brand-300" />
        </h3>
      </summary>
      <p className="px-6 pb-5 text-sm leading-relaxed text-text-secondary">{item.answer}</p>
    </details>)}
  </div>;
}
