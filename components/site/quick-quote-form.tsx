'use client'

import { Clock, Phone } from 'lucide-react'
import { SERVICE_OPTIONS, SITE } from '@/lib/site'

const fieldClass = 'block min-h-12 w-full rounded-lg border border-input bg-white px-4 text-base text-foreground shadow-xs outline-none transition focus:border-navy focus:ring-3 focus:ring-navy/20'

export function QuickQuoteForm() {
  const today = new Date().toISOString().split('T')[0]

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `Hi Deon,\n\nI would like a quote.\nZIP code: ${data.get('zip')}\nService: ${data.get('service')}\nPreferred date: ${data.get('date')}\n\nName:\nPhone:`
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Free quote request')}&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div><label htmlFor="qq-zip" className="mb-1.5 block text-sm font-semibold text-slate-700">Zip Code</label><input id="qq-zip" name="zip" type="text" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" maxLength={5} placeholder="65806" required className={fieldClass} /></div>
      <div><label htmlFor="qq-service" className="mb-1.5 block text-sm font-semibold text-slate-700">Service Needed</label><select id="qq-service" name="service" required defaultValue="" className={fieldClass}><option value="" disabled>Select a service</option>{SERVICE_OPTIONS.map((service) => <option key={service} value={service}>{service}</option>)}</select></div>
      <div><label htmlFor="qq-date" className="mb-1.5 block text-sm font-semibold text-slate-700">Preferred Date</label><input id="qq-date" name="date" type="date" min={today} required className={fieldClass} /></div>
      <button type="submit" className="mt-1 min-h-14 w-full rounded-lg bg-brand text-lg font-extrabold text-white shadow-md transition-colors hover:bg-brand-hover focus-visible:ring-4 focus-visible:ring-brand/30 focus-visible:outline-none">Email Your Quote Request</button>
      <p className="flex items-center justify-center gap-1.5 text-center text-sm text-muted-foreground"><Clock className="size-4" aria-hidden="true" /> Your email app will open. Send the draft to request a quote.</p>
      <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 text-sm font-semibold text-navy underline underline-offset-4"><Phone className="size-4" aria-hidden="true" /> Or call {SITE.phone}</a>
    </form>
  )
}
