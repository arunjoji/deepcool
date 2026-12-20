import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import {
  BUSINESS,
  CORE_SERVICES,
  SUPPORTED_AREAS_CLEAN,
  getWhatsAppUrl,
} from '../data/business'
import { BrandLogo } from './BrandLogo'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 pb-20 text-slate-300 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Your trusted local partner for AC, Refrigerator, and Washing Machine
              repair, installation, and Annual Maintenance Contracts (AMC) in
              Thykoodam, Vyttila, Ernakulam, Kerala.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={BUSINESS.primaryPhone.tel}
                className="inline-flex items-center gap-1.5 rounded-lg bg-cool-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-cool-500"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition hover:text-sky-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-sky-300">
                  All Services &amp; AMC
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-sky-300">
                  About Deep Cool Service
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-sky-300">
                  Book a Service
                </Link>
              </li>
              <li>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-sky-300"
                >
                  Directions on Google Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="transition hover:text-sky-300"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services#installation"
                  className="transition hover:text-sky-300"
                >
                  AC Installation &amp; Relocation
                </Link>
              </li>
              <li>
                <Link
                  to="/services#amc"
                  className="transition hover:text-sky-300"
                >
                  Annual Maintenance (AMC)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact &amp; Location
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span className="leading-relaxed text-slate-300">
                  {BUSINESS.fullAddress}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href={BUSINESS.primaryPhone.tel}
                    className="font-semibold text-white transition hover:text-sky-300"
                  >
                    {BUSINESS.primaryPhone.formatted}
                  </a>
                  <a
                    href={BUSINESS.secondaryPhone.tel}
                    className="font-semibold text-white transition hover:text-sky-300"
                  >
                    {BUSINESS.secondaryPhone.formatted}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="break-all transition hover:text-sky-300"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-sky-400" />
                <span>{BUSINESS.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Local SEO Service Area Strip */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs leading-relaxed text-slate-400">
            <strong className="font-semibold text-slate-200">
              Service Areas in Ernakulam:{' '}
            </strong>
            {SUPPORTED_AREAS_CLEAN.map((a) => a.name).join(' • ')} — Reliable AC,
            Refrigerator &amp; Washing Machine Repair in Thykoodam, Vyttila, Ernakulam,
            Kerala.
          </p>
          <div className="mt-4 flex flex-col items-start justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>© {year} {BUSINESS.name}. All rights reserved.</p>
            <p>Thykoodam, Vyttila, Ernakulam, Kerala 682019</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
