import { useSearchParams } from 'react-router-dom'
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { BUSINESS, getWhatsAppUrl } from '../data/business'
import { BookingForm } from '../components/BookingForm'
import { FaqAccordion } from '../components/FaqAccordion'
import { SectionHeader } from '../components/SectionHeader'

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const preselectedAppliance = searchParams.get('appliance') ?? undefined

  return (
    <div>
      {/* Header */}
      <section className="bg-navy-glow py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300 ring-1 ring-sky-400/30">
              Contact &amp; Service Booking
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              Book Doorstep Service in Thykoodam &amp; Ernakulam
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Call us directly for urgent breakdowns, chat on WhatsApp for quick
              queries, or fill the form below to prepare your booking request in
              seconds.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-ice-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Booking Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-2xl font-extrabold text-navy-900">
                  Schedule a Technician Visit
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Share your appliance details below and send your booking via
                  WhatsApp or Email for quick slot confirmation.
                </p>

                <div className="mt-6">
                  <BookingForm defaultAppliance={preselectedAppliance} />
                </div>
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-navy-900 p-6 text-white shadow-xl sm:p-8">
                <h2 className="font-display text-2xl font-extrabold">
                  Direct Contact Details
                </h2>
                <p className="mt-1.5 text-sm text-slate-300">
                  Reach Deep Cool Service directly—no call centers, speak straight
                  with our local team.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Call Us
                      </p>
                      <div className="mt-1 flex flex-col gap-1">
                        <a
                          href={BUSINESS.primaryPhone.tel}
                          className="font-display text-lg font-extrabold text-white transition hover:text-sky-300"
                        >
                          {BUSINESS.primaryPhone.formatted}
                        </a>
                        <a
                          href={BUSINESS.secondaryPhone.tel}
                          className="font-display text-lg font-extrabold text-white transition hover:text-sky-300"
                        >
                          {BUSINESS.secondaryPhone.formatted}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        WhatsApp Quick Chat
                      </p>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-500"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Chat on WhatsApp Now
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="mt-1 block break-all text-sm font-semibold text-white transition hover:text-sky-300 sm:text-base"
                      >
                        {BUSINESS.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Address / Service Location
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-200">
                        {BUSINESS.fullAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Working Hours
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {BUSINESS.hours}
                      </p>
                      <p className="mt-0.5 text-xs text-sky-300">
                        {BUSINESS.emergencyNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pricing Disclosure Box */}
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <h3 className="font-display text-base font-extrabold text-navy-900">
                      Inspection &amp; Pricing Transparency
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      Zero hidden charges. An upfront estimate is shared after
                      doorstep inspection and work starts only with your
                      approval. Call us anytime to confirm the current visiting
                      charge for your locality.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col items-start justify-between gap-3 border-b border-slate-100 px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-lg font-extrabold text-navy-900">
                  Find Us in Thykoodam, Vyttila
                </h2>
                <p className="text-xs text-slate-500 sm:text-sm">
                  {BUSINESS.fullAddress}
                </p>
              </div>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-ice-50 px-4 py-2 text-xs font-bold text-cool-700 transition hover:bg-ice-100"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="aspect-[16/7] min-h-[260px] w-full bg-slate-100">
              <iframe
                title="Deep Cool Service Location Map - Thykoodam, Vyttila, Ernakulam"
                src="https://maps.google.com/maps?q=Thykoodam,+Vyttila,+Ernakulam,+Kerala+682019&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Before You Book"
            title="Common Service Questions"
          />
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </div>
  )
}
