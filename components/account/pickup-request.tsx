'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SITE, formatRange, type VolumeTier } from '@/lib/site'

type Props = { tier: VolumeTier; promo: boolean; sameDay: boolean; cleanup: boolean; infestation: string; discount: string; email: string; blocks: { blocked_date: string; time_slot: string }[]; blocksError: boolean }

export function PickupRequest({ tier, promo, sameDay, cleanup, infestation, discount, email, blocks, blocksError }: Props) {
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState('morning')
  const [address, setAddress] = useState('')
  const [zip, setZip] = useState('')
  const [message, setMessage] = useState('')
  const extra = (sameDay ? 40 : 0) + (cleanup ? 40 : 0) + (infestation === 'standard' ? 75 : infestation === 'severe' ? 125 : 0)
  const rate = discount === 'repeat' ? 0.1 : discount === 'community' ? 0.05 : 0
  const min = promo ? 50 : Math.round((tier.min + extra) * (1 - rate) * 100) / 100
  const max = promo ? 50 : Math.round((tier.max + extra) * (1 - rate) * 100) / 100
  const options = [{ id: 'morning', label: 'Morning · 8am–12pm' }, { id: 'afternoon', label: 'Afternoon · 12pm–4pm' }, { id: 'evening', label: 'Evening · 4pm–7pm' }]
  const isBlocked = (time: string) => blocks.some((block) => block.blocked_date === date && (block.time_slot === 'all_day' || block.time_slot === time))
  function request(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const chosenDate = new Date(`${date}T12:00:00`)
    if (blocksError || isBlocked(slot)) return setMessage('That time is unavailable. Please choose another time or call us.')
    if (promo && (chosenDate.getDay() !== 6 || chosenDate.getDate() > 7)) return setMessage('The curbside promotion is available on the first Saturday of each month.')
    const details = [`Email: ${email}`, `Date requested: ${date}`, `Time requested: ${slot}`, `Address: ${address}`, `ZIP: ${zip}`, `Estimate: ${formatRange(min, max)}`, `Load: ${promo ? '$50 curbside pickup (one item)' : tier.label}`, ...(promo ? [] : [`Same-day priority: ${sameDay ? 'yes' : 'no'}`, `Excessive cleanup: ${cleanup ? 'yes' : 'no'}`, `Infestation: ${infestation}`, `Discount requested: ${discount}`])].join('\n')
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Pickup request')}&body=${encodeURIComponent(`Hi Deon,\n\nI would like to request a pickup.\n\n${details}\n\nName:\nPhone:`)}`
    setMessage('Your email app should open with your request. Your date is not booked until Deon confirms it.')
  }
  const input = 'min-h-12 w-full rounded-lg border border-input bg-background px-3 text-foreground'
  return <section className="bg-surface px-4 py-12 md:py-16"><div className="mx-auto max-w-3xl"><Link href="/pricing#estimator" className="text-sm font-bold text-navy underline underline-offset-4">Back to estimate</Link><div className="mt-5 flex flex-col gap-2"><p className="text-sm font-bold uppercase tracking-widest text-brand">Pickup request</p><h1 className="text-4xl font-black text-navy">Let&apos;s plan your haul.</h1><p className="text-muted-foreground">Your estimate is {formatRange(min, max)}. No payment is due today.</p></div><div className="mt-6 rounded-xl border border-border bg-accent p-4 text-sm leading-relaxed text-accent-foreground"><strong>Request by email:</strong> Online booking is not yet active. Deon will confirm your date, service area, and final price directly. This form does not reserve a time.</div><form onSubmit={request} className="mt-6 flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:p-8"><label className="flex flex-col gap-2 text-sm font-bold" htmlFor="date">Preferred date<input id="date" type="date" required value={date} min={new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })} onChange={(e) => setDate(e.target.value)} className={input} /></label><label className="flex flex-col gap-2 text-sm font-bold" htmlFor="slot">Preferred time<select id="slot" value={slot} onChange={(e) => setSlot(e.target.value)} className={input}>{options.map((item) => <option key={item.id} value={item.id} disabled={!!date && isBlocked(item.id)}>{item.label}{date && isBlocked(item.id) ? ' (blocked)' : ''}</option>)}</select></label><label className="flex flex-col gap-2 text-sm font-bold" htmlFor="address">Street address<input id="address" required maxLength={200} autoComplete="street-address" value={address} onChange={(e) => setAddress(e.target.value)} className={input} /></label><label className="flex flex-col gap-2 text-sm font-bold" htmlFor="zip">ZIP code<input id="zip" required pattern="[0-9]{5}" inputMode="numeric" autoComplete="postal-code" value={zip} onChange={(e) => setZip(e.target.value)} className={input} /></label><p className="text-sm text-muted-foreground">Serving Springfield and the surrounding 50-mile area. Your service area and availability will be confirmed by Deon.</p>{blocksError && <p role="alert" className="text-sm text-destructive">Availability could not be loaded. Please call us to request a pickup.</p>}{message && <p role="status" className="text-sm font-semibold text-navy">{message}</p>}<button disabled={blocksError} className="min-h-12 rounded-lg bg-primary px-5 font-bold text-primary-foreground disabled:opacity-60">Open email request</button><a href={SITE.phoneHref} className="text-center text-sm font-bold text-navy underline underline-offset-4">Or call {SITE.phone}</a></form></div></section>
}
