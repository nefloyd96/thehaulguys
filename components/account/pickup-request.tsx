'use client'

import { useActionState, useState } from 'react'
import Link from 'next/link'
import useSWR from 'swr'
import { submitPickupRequest } from '@/app/book/actions'
import { SITE, formatRange, type VolumeTier } from '@/lib/site'

type Props = { tier: VolumeTier; promo: boolean; sameDay: boolean; cleanup: boolean; infestation: string; discount: string; blocks: { blocked_date: string; time_slot: string }[]; blocksError: boolean }

export function PickupRequest({ tier, promo, sameDay, cleanup, infestation, discount, blocks, blocksError }: Props) {
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState('morning')
  const [address, setAddress] = useState('')
  const [zip, setZip] = useState('')
  const { data: currentBlocks, error: availabilityError } = useSWR<{ blocked_date: string; time_slot: string }[]>('/book/availability', async (url: string) => {
    const response = await fetch(url)
    if (!response.ok) throw new Error('Availability unavailable')
    return response.json()
  }, { fallbackData: blocksError ? undefined : blocks, refreshInterval: 15000 })
  const availabilityUnavailable = !!availabilityError || !currentBlocks
  const [state, action, pending] = useActionState(submitPickupRequest, { message: '', success: false })
  const extra = (sameDay ? 40 : 0) + (cleanup ? 40 : 0) + (infestation === 'standard' ? 75 : infestation === 'severe' ? 125 : 0)
  const rate = discount === 'repeat' ? 0.1 : discount === 'community' ? 0.05 : 0
  const min = promo ? 50 : Math.round((tier.min + extra) * (1 - rate) * 100) / 100
  const max = promo ? 50 : Math.round((tier.max + extra) * (1 - rate) * 100) / 100
  const options = [{ id: 'morning', label: 'Morning · 8am–12pm' }, { id: 'afternoon', label: 'Afternoon · 12pm–4pm' }, { id: 'evening', label: 'Evening · 4pm–7pm' }]
  const isBlocked = (time: string) => (currentBlocks ?? []).some((block) => block.blocked_date === date && (block.time_slot === 'all_day' || block.time_slot === time))
  const input = 'min-h-12 w-full rounded-lg border border-input bg-background px-3 text-foreground'
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  return <section className="bg-surface px-4 py-12 md:py-16"><div className="mx-auto max-w-3xl"><Link href="/pricing#estimator" className="text-sm font-bold text-navy underline underline-offset-4">Back to estimate</Link><div className="mt-5 flex flex-col gap-2"><p className="text-sm font-bold uppercase tracking-widest text-brand">Pickup request</p><h1 className="text-4xl font-black text-navy">Let&apos;s plan your haul.</h1><p className="text-muted-foreground">Your estimate is {formatRange(min, max)}. No payment is due today.</p></div><div className="mt-6 rounded-xl border border-border bg-accent p-4 text-sm leading-relaxed text-accent-foreground"><strong>Request a pickup:</strong> Deon will confirm your date, service area, discounts, and final price directly. Submitting a request does not reserve a time.</div>{state.success ? <div role="status" className="mt-6 flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"><p className="font-semibold text-navy">{state.message}</p><Link href="/dashboard" className="font-bold text-navy underline underline-offset-4">View your requests</Link></div> : <form action={action} className="mt-6 flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:p-8"><input type="hidden" name="tier" value={tier.id} /><input type="hidden" name="promo" value={String(promo)} /><input type="hidden" name="sameDay" value={String(sameDay)} /><input type="hidden" name="cleanup" value={String(cleanup)} /><input type="hidden" name="infestation" value={infestation} /><input type="hidden" name="discount" value={discount} /><label className="flex flex-col gap-2 text-sm font-bold" htmlFor="date">Preferred date<input id="date" name="date" type="date" required value={date} min={today} onChange={(e) => setDate(e.target.value)} className={input} /></label><label className="flex flex-col gap-2 text-sm font-bold" htmlFor="slot">Preferred time<select id="slot" name="slot" value={slot} onChange={(e) => setSlot(e.target.value)} className={input}>{options.map((item) => <option key={item.id} value={item.id} disabled={!!date && isBlocked(item.id)}>{item.label}{date && isBlocked(item.id) ? ' (blocked)' : ''}</option>)}</select></label><label className="flex flex-col gap-2 text-sm font-bold" htmlFor="address">Street address<input id="address" name="address" required minLength={3} maxLength={200} autoComplete="street-address" value={address} onChange={(event) => setAddress(event.target.value)} className={input} /></label><label className="flex flex-col gap-2 text-sm font-bold" htmlFor="zip">ZIP code<input id="zip" name="zip" required pattern="[0-9]{5}" inputMode="numeric" autoComplete="postal-code" value={zip} onChange={(event) => setZip(event.target.value)} className={input} /></label><p className="text-sm text-muted-foreground">Serving Springfield and the surrounding 50-mile area. Your service area and availability will be confirmed by Deon.</p>{availabilityUnavailable && <p role="alert" className="text-sm text-destructive">Availability could not be loaded. Please call us to request a pickup.</p>}{state.message && <p role="alert" className="text-sm font-semibold text-destructive">{state.message}</p>}<button disabled={availabilityUnavailable || pending || (!!date && isBlocked(slot))} className="min-h-12 rounded-lg bg-primary px-5 font-bold text-primary-foreground disabled:opacity-60">{pending ? 'Submitting request…' : 'Submit pickup request'}</button><a href={SITE.phoneHref} className="text-center text-sm font-bold text-navy underline underline-offset-4">Or call {SITE.phone}</a></form>}</div></section>
}
