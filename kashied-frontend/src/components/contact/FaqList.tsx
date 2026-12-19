import type { FaqItem } from '@/data/faq'

function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="mt-10 space-y-4">
      {items.map((item) => (
        <details key={item.id} className="group rounded-2xl border border-line bg-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-medium text-ink transition-colors hover:text-navy sm:px-6 [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-bg text-navy transition-transform duration-200 group-open:rotate-45"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-4 w-4"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-slate sm:px-6">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

export default FaqList
