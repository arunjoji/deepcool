import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
  Repeat,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import {
  BUSINESS,
  CORE_SERVICES,
  EXTRA_SERVICES,
  SUPPORTED_BRANDS,
  getWhatsAppUrl,
} from '../data/business'
import { SectionHeader } from '../components/SectionHeader'

export function ServicesPage() {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-navy-glow py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300 ring-1 ring-sky-400/30">
              Complete Repair &amp; Maintenance
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              AC, Refrigerator &amp; Washing Machine Services
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              End-to-end residential and commercial cooling care in Thykoodam,
              Vyttila, Ernakulam—performed cleanly by experienced technicians
              with genuine spare parts and upfront estimates.
            </p>
          </div>

          {/* Quick Jump Anchors */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {CORE_SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .getElementById(service.id)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-sky-500/30"
              >
                {service.shortTitle}
              </a>
            ))}
            <a
              href="#installation"
              onClick={(e) => {
                e.preventDefault()
                document
                  .getElementById('installation')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-sky-500/30"
            >
              Installation &amp; Relocation
            </a>
            <a
              href="#amc"
              onClick={(e) => {
                e.preventDefault()
                document
                  .getElementById('amc')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-sky-500/30"
            >
              AMC Packages
            </a>
          </div>
        </div>
      </section>

      {/* Core Service Detailed Showcases */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6">
          {CORE_SERVICES.map((service, index) => {
            const isReversed = index % 2 === 1
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}
                >
                  <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-2 shadow-lg shadow-navy-900/5">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="aspect-[4/3] w-full rounded-2xl object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}
                >
                  <span className="inline-flex items-center rounded-full bg-ice-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cool-700">
                    Service 0{index + 1}
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-[2.15rem]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  {/* Types Covered */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.typesCovered.map((type) => (
                      <span
                        key={type}
                        className="rounded-lg border border-cool-500/20 bg-ice-50 px-3 py-1.5 text-xs font-bold text-navy-900"
                      >
                        {type}
                      </span>
                    ))}
                  </div>

                  {/* Detailed List */}
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-1">
                    {service.detailedServices.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cool-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      to={`/contact?appliance=${encodeURIComponent(
                        service.applianceOption
                      )}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-cool-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-cool-700"
                    >
                      <CalendarCheck className="h-4.5 w-4.5" />
                      Book {service.shortTitle}
                    </Link>
                    <a
                      href={getWhatsAppUrl(
                        `Hello Deep Cool Service, I need ${service.shortTitle} in Ernakulam. Please share availability and inspection charge.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-4.5 w-4.5 text-emerald-600" />
                      WhatsApp Inquiry
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Installation & AMC */}
      <section className="bg-ice-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Specialized Solutions"
            title="Installation, Relocation &amp; Annual Maintenance (AMC)"
            description="Keep cooling systems running efficiently year-round—whether you are setting up a new AC or protecting multiple units under preventive upkeep."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {EXTRA_SERVICES.map((item, idx) => {
              const Icon = idx === 0 ? Wrench : Repeat
              return (
                <div
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-28 flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                >
                  <div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-sky-400">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-extrabold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {item.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700">
                      {item.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cool-600" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      to={`/contact?appliance=${encodeURIComponent(
                        idx === 0
                          ? 'AC Installation / Relocation'
                          : 'Annual Maintenance Contract (AMC)'
                      )}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-cool-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-cool-700"
                    >
                      Request a Quote
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={BUSINESS.primaryPhone.tel}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-navy-900 transition hover:bg-ice-50"
                    >
                      <Phone className="h-4 w-4 text-cool-600" />
                      {BUSINESS.primaryPhone.display}
                    </a>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Transparent Pricing Callout */}
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-extrabold text-navy-900">
                  Transparent Inspection &amp; Repair Pricing
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-slate-700">
                  We always share a clear estimate after doorstep inspection.
                  Call{' '}
                  <a
                    href={BUSINESS.primaryPhone.tel}
                    className="font-bold text-navy-900 underline"
                  >
                    {BUSINESS.primaryPhone.display}
                  </a>{' '}
                  to confirm standard visiting charges and part warranties before
                  we dispatch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Brands */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Brands We Repair"
            title="Trusted Multi-Brand Expertise"
            description="Servicing inverter and standard models from all leading AC, refrigerator, and washing machine manufacturers."
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {SUPPORTED_BRANDS.map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center rounded-xl border border-slate-200 bg-ice-50/50 px-3 py-3 text-center font-display text-xs font-bold text-navy-900 sm:text-sm"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
