import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import aboutTeamImg from '../assets/about-team.jpg'
import {
  BUSINESS,
  SUPPORTED_AREAS_CLEAN,
  SUPPORTED_BRANDS,
  USPS,
} from '../data/business'
import { SectionHeader } from '../components/SectionHeader'

const SAFETY_STANDARDS = [
  {
    icon: Sparkles,
    title: 'Neat, Mess-Free Servicing',
    description:
      'We use waterproof protective covers during jet-pump AC cleaning and keep your living room, kitchen, and utility area clean.',
  },
  {
    icon: ShieldCheck,
    title: 'Electrical & Gas Safety Checks',
    description:
      'Proper earthing verification, leak testing, capacitor checks, and safe refrigerant handling on every cooling unit.',
  },
  {
    icon: ClipboardCheck,
    title: 'Honest Diagnostics First',
    description:
      'We repair only what genuinely needs attention and explain worn parts clearly so you can make informed decisions.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-First Local Care',
    description:
      'Being based in Thykoodam means our reputation grows through repeat referrals and lasting neighborhood relationships.',
  },
]

const USP_ICONS = [Award, Zap, ClipboardCheck, ShieldCheck]

export function AboutPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy-glow py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300 ring-1 ring-sky-400/30">
              About Deep Cool Service
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              Your Trusted Cooling &amp; Appliance Partner in Thykoodam, Ernakulam
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Dedicated to reliable doorstep repair, preventive maintenance, and
              installation for residential and commercial cooling systems across
              Ernakulam, Kerala.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story + Team Image */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-2 shadow-xl shadow-navy-900/10">
                <img
                  src={aboutTeamImg}
                  alt="Deep Cool Service technicians ready for doorstep appliance repair in Kerala"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
                <MapPin className="h-4 w-4 text-cool-600" />
                <span>{BUSINESS.fullAddress}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full bg-ice-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cool-700">
                Our Story &amp; Commitment
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900">
                Craftsmanship You Can Welcome Into Your Home
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Deep Cool Service is your trusted partner for professional
                cooling and appliance maintenance solutions. Based in Thykoodam,
                Vyttila, Ernakulam, Kerala, we specialize in comprehensive
                repair, servicing, and installation for residential and
                commercial cooling systems.
              </p>
              <p className="mt-3.5 text-base leading-relaxed text-slate-600">
                From Split, Duct, Cassette, Portable, and Window ACs to
                single-door, double-door, and side-by-side refrigerators and
                front-load, top-load, and semi-automatic washing machines—our
                team approaches every call with practical know-how, clear
                pricing, and genuine respect for your time and home.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Residential & commercial cooling care',
                  'Multi-brand diagnostic experience',
                  'Seasonal AMC upkeep packages',
                  'Direct, accountable local team',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm font-semibold text-navy-900"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-cool-600" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-cool-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-cool-700"
                >
                  Book a Service
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS.primaryPhone.tel}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-navy-900 transition hover:bg-ice-50"
                >
                  <Phone className="h-4 w-4 text-cool-600" />
                  Call {BUSINESS.primaryPhone.display}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Service Standards */}
      <section className="bg-ice-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Safety & Quality Standards"
            title="How We Care for Your Appliances &amp; Home"
            description="Every doorstep visit follows careful safety, cleanliness, and diagnostic practices."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SAFETY_STANDARDS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ice-100 text-cool-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-navy-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Why Choose Us?"
            title="Four Promises on Every Service Call"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {USPS.map((usp, index) => {
              const Icon = USP_ICONS[index % USP_ICONS.length]
              return (
                <div
                  key={usp.title}
                  className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-sky-400">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-navy-900">
                      {usp.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {usp.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Localities & Brands */}
      <section className="bg-navy-glow py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-extrabold">
                Neighborhoods We Serve
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Fast local dispatch from our Thykoodam, Vyttila center across
                Ernakulam:
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {SUPPORTED_AREAS_CLEAN.map((area) => (
                  <span
                    key={area.name}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      area.primary
                        ? 'bg-sky-400/25 text-white ring-1 ring-sky-300/50'
                        : 'bg-white/10 text-slate-200'
                    }`}
                  >
                    {area.name}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold">
                Major Brands Supported
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Experienced service across all popular cooling and laundry
                brands:
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {SUPPORTED_BRANDS.map((brand) => (
                  <span
                    key={brand}
                    className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-slate-100 ring-1 ring-white/10"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
