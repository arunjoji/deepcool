import { useEffect, useState, type FormEvent } from 'react'
import { CheckCircle2, Mail, MessageCircle, Phone, RotateCcw } from 'lucide-react'
import {
  APPLIANCE_OPTIONS,
  BUSINESS,
  PREFERRED_TIMES,
  getWhatsAppUrl,
} from '../data/business'

interface BookingFormProps {
  defaultAppliance?: string
}

interface FormState {
  name: string
  phone: string
  appliance: string
  preferredTime: string
  location: string
  issue: string
}

export function BookingForm({ defaultAppliance }: BookingFormProps) {
  const resolveInitialAppliance = (value?: string) => {
    if (!value) return APPLIANCE_OPTIONS[0]
    const matched = APPLIANCE_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(value.toLowerCase())
    )
    return matched ?? APPLIANCE_OPTIONS[0]
  }

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    appliance: resolveInitialAppliance(defaultAppliance),
    preferredTime: PREFERRED_TIMES[0],
    location: '',
    issue: '',
  })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (defaultAppliance) {
      setForm((prev) => ({
        ...prev,
        appliance: resolveInitialAppliance(defaultAppliance),
      }))
    }
  }, [defaultAppliance])

  const buildMessage = () => {
    const lines = [
      'Service Booking Request — Deep Cool Service',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Appliance / Service: ${form.appliance}`,
      `Preferred Time: ${form.preferredTime}`,
      form.location.trim() ? `Area / Address: ${form.location.trim()}` : null,
      `Issue Details: ${form.issue.trim() || 'Routine servicing / inspection requested'}`,
    ].filter(Boolean)
    return lines.join('\n')
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (form.name.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setError('')
    setForm({
      name: '',
      phone: '',
      appliance: resolveInitialAppliance(defaultAppliance),
      preferredTime: PREFERRED_TIMES[0],
      location: '',
      issue: '',
    })
  }

  if (submitted) {
    const message = buildMessage()
    const whatsappHref = getWhatsAppUrl(message)
    const mailtoHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
      `Service Booking: ${form.appliance} — ${form.name}`
    )}&body=${encodeURIComponent(message)}`

    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-extrabold text-navy-900">
          Booking Details Ready!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Choose how you’d like to send your request to Deep Cool Service for the
          fastest confirmation. WhatsApp gives the quickest response from our
          dispatch desk.
        </p>

        <div className="mt-5 rounded-2xl border border-emerald-200/80 bg-white p-4 text-sm text-slate-700">
          <p className="font-semibold text-navy-900">Request Summary</p>
          <dl className="mt-2 space-y-1.5 text-slate-600">
            <div>
              <dt className="inline font-semibold text-slate-800">Name: </dt>
              <dd className="inline">{form.name}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-slate-800">Phone: </dt>
              <dd className="inline">{form.phone}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-slate-800">Service: </dt>
              <dd className="inline">{form.appliance}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-slate-800">Time: </dt>
              <dd className="inline">{form.preferredTime}</dd>
            </div>
            {form.location && (
              <div>
                <dt className="inline font-semibold text-slate-800">Area: </dt>
                <dd className="inline">{form.location}</dd>
              </div>
            )}
            {form.issue && (
              <div>
                <dt className="inline font-semibold text-slate-800">Issue: </dt>
                <dd className="inline">{form.issue}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4.5 w-4.5" />
            Send via WhatsApp
          </a>
          <a
            href={mailtoHref}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-navy-800"
          >
            <Mail className="h-4.5 w-4.5" />
            Send via Email
          </a>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-200/80 pt-4 text-xs text-slate-600">
          <a
            href={BUSINESS.primaryPhone.tel}
            className="inline-flex items-center gap-1.5 font-semibold text-navy-900 hover:text-cool-700"
          >
            <Phone className="h-3.5 w-3.5 text-cool-600" />
            Prefer to talk? Call {BUSINESS.primaryPhone.display}
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-navy-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Edit / New Booking
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-name"
            className="block text-sm font-semibold text-navy-900"
          >
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="booking-name"
            type="text"
            required
            placeholder="e.g. Rajesh Nair"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition focus:border-cool-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-cool-500/10"
          />
        </div>

        <div>
          <label
            htmlFor="booking-phone"
            className="block text-sm font-semibold text-navy-900"
          >
            Phone Number <span className="text-rose-500">*</span>
          </label>
          <input
            id="booking-phone"
            type="tel"
            required
            placeholder="e.g. 98470 00000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition focus:border-cool-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-cool-500/10"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-appliance"
            className="block text-sm font-semibold text-navy-900"
          >
            Appliance Type
          </label>
          <select
            id="booking-appliance"
            value={form.appliance}
            onChange={(e) => setForm({ ...form, appliance: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 transition focus:border-cool-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-cool-500/10"
          >
            {APPLIANCE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="booking-time"
            className="block text-sm font-semibold text-navy-900"
          >
            Preferred Time
          </label>
          <select
            id="booking-time"
            value={form.preferredTime}
            onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 transition focus:border-cool-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-cool-500/10"
          >
            {PREFERRED_TIMES.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="booking-location"
          className="block text-sm font-semibold text-navy-900"
        >
          Locality / Landmark{' '}
          <span className="font-normal text-slate-400">(Optional)</span>
        </label>
        <input
          id="booking-location"
          type="text"
          placeholder="e.g. Near Thykoodam Bridge, Vyttila"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition focus:border-cool-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-cool-500/10"
        />
      </div>

      <div>
        <label
          htmlFor="booking-issue"
          className="block text-sm font-semibold text-navy-900"
        >
          Issue Description
        </label>
        <textarea
          id="booking-issue"
          rows={4}
          placeholder="Briefly describe the issue (e.g. Split AC not cooling, water leaking, fridge freezer fine but bottom warm, washing machine not spinning)..."
          value={form.issue}
          onChange={(e) => setForm({ ...form, issue: e.target.value })}
          className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition focus:border-cool-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-cool-500/10"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-700"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full rounded-xl bg-cool-600 px-6 py-3.5 text-base font-bold text-white shadow-md shadow-cool-600/20 transition hover:bg-cool-700 active:scale-[0.99]"
      >
        Prepare Booking Request
      </button>

      <p className="text-center text-xs text-slate-500">
        No online payment required. Transparent upfront estimate shared at your
        doorstep before repair begins.
      </p>
    </form>
  )
}
