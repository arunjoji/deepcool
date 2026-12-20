import { Link } from 'react-router-dom'
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react'
import { BUSINESS, getWhatsAppUrl } from '../data/business'

export function MobileActionBar() {
  return (
    <>
      {/* Sticky Bottom Bar for Mobile */}
      <div
        className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-2.5 py-2 shadow-[0_-4px_20px_rgba(11,31,58,0.12)] backdrop-blur-md md:hidden"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={BUSINESS.primaryPhone.tel}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-2 py-2.5 text-xs font-bold text-white shadow-sm active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 text-sky-400" />
            Call Now
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-2 py-2.5 text-xs font-bold text-white shadow-sm active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <Link
            to="/contact"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-cool-600 px-2 py-2.5 text-xs font-bold text-white shadow-sm active:scale-[0.98]"
          >
            <CalendarCheck className="h-4 w-4" />
            Book
          </Link>
        </div>
      </div>

      {/* Floating WhatsApp Button for Desktop */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-emerald-600 py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/25 transition hover:-translate-y-0.5 hover:bg-emerald-500 md:flex"
        aria-label="Chat with Deep Cool Service on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp Us</span>
      </a>
    </>
  )
}
