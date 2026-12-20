import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { BUSINESS } from '../data/business'
import { BrandLogo } from './BrandLogo'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact & Booking', to: '/contact' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Info Bar */}
      <div className="hidden bg-navy-950 text-sky-100/90 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-xs">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              Thykoodam, Vyttila, Ernakulam
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-sky-400" />
              {BUSINESS.hours}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${BUSINESS.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-sky-400" />
              {BUSINESS.email}
            </a>
            <span className="h-3 w-px bg-white/15" aria-hidden="true" />
            <div className="flex items-center gap-3 font-semibold text-white">
              <a
                href={BUSINESS.primaryPhone.tel}
                className="inline-flex items-center gap-1 transition hover:text-sky-300"
              >
                <Phone className="h-3.5 w-3.5 text-sky-400" />
                {BUSINESS.primaryPhone.display}
              </a>
              <span className="text-white/30">/</span>
              <a
                href={BUSINESS.secondaryPhone.tel}
                className="transition hover:text-sky-300"
              >
                {BUSINESS.secondaryPhone.display}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-cool-500 rounded-lg"
            aria-label="Deep Cool Service Home"
          >
            <BrandLogo variant="dark" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-ice-100 text-cool-700'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={BUSINESS.primaryPhone.tel}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-cool-500/40 hover:bg-ice-50"
            >
              <Phone className="h-4 w-4 text-cool-600" />
              {BUSINESS.primaryPhone.display}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-cool-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-cool-600/25 transition hover:bg-cool-700"
            >
              Book a Service
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-900 transition hover:bg-slate-50 lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-semibold transition ${
                      isActive
                        ? 'bg-ice-100 text-cool-700'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
              <a
                href={BUSINESS.primaryPhone.tel}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-navy-900"
              >
                <Phone className="h-4 w-4 text-cool-600" />
                {BUSINESS.primaryPhone.display}
              </a>
              <a
                href={BUSINESS.secondaryPhone.tel}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-navy-900"
              >
                <Phone className="h-4 w-4 text-cool-600" />
                {BUSINESS.secondaryPhone.display}
              </a>
            </div>
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2.5 flex w-full items-center justify-center rounded-xl bg-cool-600 px-4 py-3 text-sm font-semibold text-white shadow-sm"
            >
              Book a Doorstep Service
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
