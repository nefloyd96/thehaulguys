'use client'

import { useState } from 'react'
import { CheckCircle2, Clock, Phone } from 'lucide-react'
import { SERVICE_OPTIONS, SITE } from '@/lib/site'

const fieldClass =
  'block min-h-12 w-full rounded-lg border border-input bg-white px-4 text-base text-foreground shadow-xs outline-none transition focus:border-navy focus:ring-3 focus:ring-navy/20'

export function QuickQuoteForm() {
  const [submitted, setSubmitted] = useState(false)
  const today = new Date().toISOString().split('T')[0]

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 text-center" role="status">
        <CheckCircle2 className="size-14 text-green-600" aria-hidden="true" />
        <h3 className="text-2xl font-extrabold text-navy">Request received!</h3>
        <p className="text-pretty text-muted-foreground">
          {SITE.owner} will reach out shortly with your flat-rate quote. Need it faster? Give us a ring.
        </p>
        <a
          href={SITE.phoneHref}
          className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 font-bold text-white hover:bg-brand-hover"
        >
          <Phone className="size-4" aria-hidden="true" />
          Call {SITE.phone}
        </a>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="min-h-12 px-4 text-sm font-semibold text-navy underline underline-offset-4"
        >
          Submit another request
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
      }}
      className="flex flex-col gap-4"
    >
      <div>
        <label htmlFor="qq-zip" className="mb-1.5 block text-sm font-semibold text-slate-700">
          Zip Code
        </label>
        <input
          id="qq-zip"
          name="zip"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          pattern="[0-9]{5}"
          maxLength={5}
          placeholder="65806"
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="qq-service" className="mb-1.5 block text-sm font-semibold text-slate-700">
          Service Needed
        </label>
        <select id="qq-service" name="service" required defaultValue="" className={fieldClass}>
          <option value="" disabled>
            Select a service
          </option>
          {SERVICE_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="qq-date" className="mb-1.5 block text-sm font-semibold text-slate-700">
          Preferred Date
        </label>
        <input id="qq-date" name="date" type="date" min={today} required className={fieldClass} />
      </div>
      <button
        type="submit"
        className="mt-1 min-h-14 w-full rounded-lg bg-brand text-lg font-extrabold text-white shadow-md transition-colors hover:bg-brand-hover focus-visible:ring-4 focus-visible:ring-brand/30 focus-visible:outline-none"
      >
        Get Free Fast Quote
      </button>
      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <Clock className="size-3.5" aria-hidden="true" />
        Most quotes returned in under 1 hour. No obligation.
      </p>
    </form>
  )
}
