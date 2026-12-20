import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
  Zap,
} from 'lucide-react'
import heroAcImg from '../assets/hero-ac-service.jpg'
import {
  BUSINESS,
  CORE_SERVICES,
  SUPPORTED_AREAS_CLEAN,
  SUPPORTED_BRANDS,
  TESTIMONIALS,
  USPS,
  getWhatsAppUrl,
} from '../data/business'
import { SectionHeader } from '../components/SectionHeader'
import { FaqAccordion } from '../components/FaqAccordion'

const TRUST_SIGNALS = [
  {
    icon: Clock,
    title: 'Same-Day Service',
    subtitle: 'Rapid doorstep dispatch in Thykoodam & nearby areas',
  },
  {
    icon: ShieldCheck,
    title: 'Genuine Spare Parts',
    subtitle: 'Quality components backed by service warranty',
  },
  {
    icon: BadgeCheck,
    title: 'Certified Technicians',
    subtitle: 'Hands-on experts across all leading brands',
  },
  {
    icon: ClipboardCheck,
    title: 'Upfront Pricing',
    subtitle: 'Honest quotes with zero hidden charges',
  },
]

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: Phone,
    title: 'Call or Request a Slot',
    description:
      'Call 8111920725 / 9747054449 or fill our quick booking form to schedule a convenient doorstep visit.',
  },
  {
    step: '02',
    icon: Wrench,
    title: 'Doorstep Diagnosis & Quote',
    description:
      'Our technician inspects the appliance, explains the exact issue clearly, and shares an upfront estimate.',
  },
  {
    step: '03',
    icon: CheckCircle2,
    title: 'Expert Repair & Warranty',
    description:
      'After your approval, we complete the repair cleanly using genuine parts and test cooling performance thoroughly.',
  },
]

const USP_ICONS = [Award, Zap, ClipboardCheck, ShieldCheck]

export function HomePage() {
  return (
    <div>
      {/* HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ice-50 via-white to-white bg-frost-grid">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:pb-24 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cool-500/20 bg-white px-3.5 py-1.5 text-xs font-bold text-cool-700 shadow-xs">
                <MapPin className="h-3.5 w-3.5 text-cool-600" />
                Serving Thykoodam, Vyttila &amp; Ernakulam
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.35rem]">
                Reliable Doorstep{' '}
                <span className="text-cool-600">Cooling &amp; Appliance</span>{' '}
                Care You Can Trust.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Expert repair, jet-pump deep cleaning, installation, and AMC
                maintenance for{' '}
                <strong className="font-semibold text-navy-900">
                  Air Conditioners, Refrigerators, and Washing Machines
                </strong>{' '}
                across Thykoodam, Ernakulam, Kerala.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cool-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-cool-600/25 transition hover:-translate-y-0.5 hover:bg-cool-700"
                >
                  <CalendarCheck className="h-5 w-5" />
                  Book a Service
                </Link>
                <a
                  href={BUSINESS.primaryPhone.tel}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-base font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-navy-800"
                >
                  <Phone className="h-5 w-5 text-sky-400" />
                  Call {BUSINESS.primaryPhone.display}
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4.5 w-4.5 text-emerald-600" />
                  WhatsApp Chat
                </a>
              </div>

              {/* Quick Trust Bullets */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-slate-200/80 pt-6 text-sm font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-cool-600" />
                  Same-Day Dispatch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-cool-600" />
                  All Major Brands
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-cool-600" />
                  Zero Hidden Charges
                </span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative lg:col-span-6">
              <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-sky-200/60 via-ice-100/40 to-transparent blur-2xl" />
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-2xl shadow-navy-900/10">
                <img
                  src={heroAcImg}
                  alt="Deep Cool Service technician inspecting a split air conditioner inside a bright modern Kerala living room"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>

              {/* Floating Trust Pill 1 */}
              <div className="mt-4 flex flex-wrap gap-3 sm:absolute sm:-bottom-5 sm:left-5 sm:mt-0">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 shadow-xl shadow-navy-900/10">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                    <Star className="h-5 w-5 fill-amber-400" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-extrabold text-navy-900">
                      Local Customer Favorite
                    </p>
                    <p className="text-xs text-slate-500">
                      Trusted across Vyttila &amp; Thykoodam
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Trust Pill 2 */}
              <div className="hidden items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-xl shadow-navy-900/10 sm:flex sm:absolute sm:-top-4 sm:right-5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
                <span className="text-xs font-bold text-navy-900">
                  Open Today • 8 AM – 8 PM
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST SIGNALS BAND */}
      <section className="bg-navy-glow py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_SIGNALS.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    {title}
                  </h2>
                  <p className="mt-0.5 text-sm leading-snug text-slate-300">
                    {subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK SERVICE CARDS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Our Core Services"
            title="Expert Repair &amp; Maintenance for Every Cooling Need"
            description="From emergency AC breakdowns and fridge cooling failures to front-load washing machine servicing—we bring reliable workmanship straight to your doorstep."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {CORE_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cool-500/30 hover:shadow-xl hover:shadow-navy-900/8"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                    {service.typesCovered.slice(0, 3).map((type) => (
                      <span
                        key={type}
                        className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-navy-900 backdrop-blur-sm"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-extrabold text-navy-900">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cool-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-2.5 pt-2">
                    <Link
                      to={`/contact?appliance=${encodeURIComponent(
                        service.applianceOption
                      )}`}
                      className="inline-flex flex-1 items-center justify-center rounded-xl bg-cool-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-cool-700"
                    >
                      Book Now
                    </Link>
                    <Link
                      to={`/services#${service.id}`}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-cool-500/40 hover:bg-ice-50"
                    >
                      Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-ice-200 bg-ice-50 p-6 sm:flex-row sm:px-8">
            <div>
              <h3 className="font-display text-lg font-extrabold text-navy-900">
                Also need AC Installation, Relocation, or Annual Maintenance (AMC)?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Explore complete Split, Duct, Cassette, Portable &amp; Window AC
                packages for homes and offices.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
            >
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS + TRANSPARENT PRICING DISCLOSURE */}
      <section className="bg-ice-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Simple & Transparent"
            title="How Doorstep Service Works"
            description="No guesswork, no hidden charges. You know the exact estimate before our technicians begin any repair."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map(({ step, icon: Icon, title, description }) => (
              <div
                key={step}
                className="relative rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm"
              >
                <span className="font-display text-4xl font-extrabold text-ice-200">
                  {step}
                </span>
                <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-ice-100 text-cool-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-navy-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>

          {/* Pricing / Inspection Fee Disclosure */}
          <div className="mt-8 rounded-3xl border border-cool-500/25 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Clear Pricing &amp; Inspection Disclosure
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-navy-900">
                  Honest Upfront Estimates — Zero Hidden Charges
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  We believe trust starts before we open a tool bag. Every job
                  begins with a thorough doorstep inspection followed by a clear
                  repair estimate covering labor and genuine spare parts. A
                  standard visiting/inspection fee applies depending on your
                  distance—call us to confirm the exact charge for your area
                  before booking. Repair work starts only after your approval.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
                <a
                  href={BUSINESS.primaryPhone.tel}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
                >
                  <Phone className="h-4 w-4 text-sky-400" />
                  Confirm Visiting Charge
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-navy-900 transition hover:bg-ice-50"
                >
                  Request Free Estimate Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                align="left"
                eyebrow="Why Choose Deep Cool Service"
                title="Local Expertise Built on Trust &amp; Craftsmanship"
                description="Based right here in Thykoodam, Vyttila, we understand Kerala’s humid climate and the heavy cooling demand your home and business rely on every day."
              />
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
                >
                  More About Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-navy-900 transition hover:bg-ice-50"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Ask a Technician
                </a>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {USPS.map((usp, index) => {
                const Icon = USP_ICONS[index % USP_ICONS.length]
                return (
                  <div
                    key={usp.title}
                    className="rounded-3xl border border-slate-200 bg-ice-50/40 p-6 transition hover:border-cool-500/30 hover:bg-white hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cool-600 text-white shadow-sm shadow-cool-600/20">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-extrabold text-navy-900">
                      {usp.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {usp.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE AREAS & SUPPORTED BRANDS */}
      <section className="bg-navy-glow py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Areas */}
            <div>
              <SectionHeader
                align="left"
                dark
                eyebrow="Coverage Area"
                title="Fast Doorstep Service Across Ernakulam"
                description="Quick response times from our Thykoodam, Vyttila hub to homes, flats, shops, and offices in surrounding localities."
              />
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {SUPPORTED_AREAS_CLEAN.map((area) => (
                  <div
                    key={area.name}
                    className={`rounded-xl px-3.5 py-3 text-sm transition ${
                      area.primary
                        ? 'bg-sky-400/20 text-white ring-1 ring-sky-300/40'
                        : 'bg-white/6 text-slate-200 ring-1 ring-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      <MapPin
                        className={`h-3.5 w-3.5 shrink-0 ${
                          area.primary ? 'text-sky-300' : 'text-sky-400/80'
                        }`}
                      />
                      <span>{area.name}</span>
                    </div>
                    <p className="mt-0.5 pl-5 text-[11px] text-slate-300">
                      {area.note}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm text-slate-300">
                Outside this list? Call{' '}
                <a
                  href={BUSINESS.primaryPhone.tel}
                  className="font-bold text-sky-300 underline decoration-sky-400/40 underline-offset-4 hover:text-white"
                >
                  {BUSINESS.primaryPhone.display}
                </a>{' '}
                to check same-day availability in your locality.
              </p>
            </div>

            {/* Brands */}
            <div>
              <SectionHeader
                align="left"
                dark
                eyebrow="Multi-Brand Support"
                title="All Major Appliance Brands Serviced"
                description="Our technicians are experienced across inverter and non-inverter models from India’s most trusted cooling and home appliance brands."
              />
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SUPPORTED_BRANDS.map((brand) => (
                  <div
                    key={brand}
                    className="flex items-center justify-center rounded-xl border border-white/10 bg-white/8 px-3 py-3.5 text-center font-display text-sm font-bold tracking-tight text-white transition hover:border-sky-400/40 hover:bg-white/12"
                  >
                    {brand}
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-slate-400">
                All brand names belong to their respective owners. Deep Cool
                Service is an independent multi-brand service and repair center
                in Ernakulam.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Customer Feedback"
            title="What Local Customers Say"
            description="Dependable cooling service remembered for punctuality, neat work, and honest pricing across Thykoodam, Vyttila, and Ernakulam."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((review) => (
              <figure
                key={review.name}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-ice-50/40 p-7"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-amber-400"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-base leading-relaxed text-slate-700">
                    “{review.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-4">
                  <div>
                    <p className="font-display text-sm font-extrabold text-navy-900">
                      {review.name}
                    </p>
                    <p className="text-xs text-slate-500">{review.area}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-cool-700 ring-1 ring-slate-200">
                    {review.service}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ice-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                align="left"
                eyebrow="FAQ"
                title="Frequently Asked Questions"
                description="Quick answers about response times, inspection fees, spare part warranties, AC types, and AMC plans."
              />
              <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="font-display text-base font-extrabold text-navy-900">
                  Have another question?
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  Speak directly with our team for instant troubleshooting advice
                  or booking support.
                </p>
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={BUSINESS.primaryPhone.tel}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-cool-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-cool-700"
                  >
                    <Phone className="h-4 w-4" />
                    {BUSINESS.primaryPhone.display}
                  </a>
                  <a
                    href={BUSINESS.secondaryPhone.tel}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-navy-900 transition hover:bg-ice-50"
                  >
                    <Phone className="h-4 w-4 text-cool-600" />
                    {BUSINESS.secondaryPhone.display}
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION CTA */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-glow px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300 ring-1 ring-sky-400/30">
              Need Urgent Repair Today?
            </span>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Get Your Cooling &amp; Appliances Running Like New
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-base text-slate-300">
              Same-day doorstep service across Thykoodam, Vyttila, Poonithura &amp;
              Ernakulam. Call now or book online in under a minute.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={BUSINESS.primaryPhone.tel}
                className="inline-flex items-center gap-2 rounded-xl bg-cool-500 px-6 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-cool-600"
              >
                <Phone className="h-5 w-5" />
                {BUSINESS.primaryPhone.formatted}
              </a>
              <a
                href={BUSINESS.secondaryPhone.tel}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 text-base font-bold text-white ring-1 ring-white/25 transition hover:bg-white/20"
              >
                <Phone className="h-5 w-5 text-sky-300" />
                {BUSINESS.secondaryPhone.formatted}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-bold text-navy-900 transition hover:bg-ice-100"
              >
                Book Service Online
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
