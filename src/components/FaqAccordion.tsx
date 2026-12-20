import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQS } from '../data/business'

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="space-y-3">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={faq.question}
            className={`overflow-hidden rounded-2xl border transition ${
              isOpen
                ? 'border-cool-500/40 bg-white shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base font-bold text-navy-900 sm:text-lg">
                {faq.question}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                  isOpen
                    ? 'bg-cool-600 text-white rotate-180'
                    : 'bg-ice-100 text-cool-700'
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base">
                {faq.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
