'use client'

import { useState } from 'react'
import { AlertTriangle, Check, Sparkles, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SITE, VOLUME_TIERS, formatRange } from '@/lib/site'

const ADD_ONS = [
  { id: 'sameDay', label: 'Same-Day Priority', price: '+$40', min: 40, max: 40, icon: Zap },
  { id: 'cleanup', label: 'Excessive Cleanup / Bagging', price: '+$40', min: 40, max: 40, icon: Sparkles },
] as const

type AddOnId = (typeof ADD_ONS)[number]['id']

export function Estimator() {
  const [tierIndex, setTierIndex] = useState(1)
  const [addOns, setAddOns] = useState<Record<AddOnId, boolean>>({
    sameDay: false,
    cleanup: false,
  })
  const [promo, setPromo] = useState(false)
  const [infestation, setInfestation] = useState<'none' | 'standard' | 'severe'>('none')
  const [discount, setDiscount] = useState<'none' | 'repeat' | 'community'>('none')

  const tier = VOLUME_TIERS[tierIndex]
  const selectedAddOns = promo ? [] : ADD_ONS.filter((a) => addOns[a.id])
  const infestationFee = promo ? 0 : infestation === 'standard' ? 75 : infestation === 'severe' ? 125 : 0
  const discountRate = promo ? 0 : discount === 'repeat' ? 0.10 : discount === 'community' ? 0.05 : 0
  const extras = selectedAddOns.reduce((sum, a) => sum + a.min, 0) + infestationFee
  const totalMin = promo ? 50 : Math.round((tier.min + extras) * (1 - discountRate) * 100) / 100
  const totalMax = promo ? 50 : Math.round((tier.max + extras) * (1 - discountRate) * 100) / 100
  const sliderFill = (tierIndex / (VOLUME_TIERS.length - 1)) * 100
  const quoteDescription = promo ? '$50 curbside pickup (1 item, first Saturday of the month)' : [tier.label, ...selectedAddOns.map((a) => a.label), infestationFee ? `${infestation} infestation` : '', discountRate ? `${discountRate * 100}% discount` : ''].filter(Boolean).join(', ')
  const emailLink = `mailto:${SITE.email}?subject=${encodeURIComponent('Junk removal estimate request')}&body=${encodeURIComponent(`Hi Deon,\n\nI would like to request a quote for: ${quoteDescription}.\nEstimated range: ${formatRange(totalMin, totalMax)}.\n\nName:\nPhone:\nAddress and ZIP:\nPreferred date: `)}`

  return (
    <section id="estimator" className="scroll-mt-24 bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">Transparent Pricing</p>
          <h2 className="mt-2 text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl md:text-5xl">
            Instant Volume Cost Estimator
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Slide to how much of our truck your junk fills. Labor, loading, hauling and disposal are all
            included.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-8">
            <label className="mb-6 flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-4 text-navy">
              <input type="checkbox" checked={promo} onChange={(e) => setPromo(e.target.checked)} className="mt-1 size-5 accent-brand" />
              <span><strong className="block">$50 Curbside Pickup</strong><span className="text-sm">1 item, first Saturday of every month. Flat $50; other options do not apply.</span></span>
            </label>
            <fieldset disabled={promo} className={cn(promo && 'opacity-50')}>
              <legend className="text-lg font-extrabold text-navy">1. Choose your truck load</legend>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {VOLUME_TIERS.map((t, i) => {
                  const active = i === tierIndex
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTierIndex(i)}
                      aria-pressed={active}
                      className={cn(
                        'flex min-h-28 flex-col items-center justify-between gap-2 rounded-xl border-2 p-3 text-center transition',
                        active
                          ? 'border-brand bg-red-50 shadow-md'
                          : 'border-border bg-white hover:border-navy/40',
                      )}
                    >
                      <TruckFill fill={t.fill} active={active} />
                      <span className="text-sm font-bold text-navy">{t.label}</span>
                      <span className={cn('text-sm font-semibold', active ? 'text-brand' : 'text-muted-foreground')}>
                        {formatRange(t.min, t.max)}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6">
                <label htmlFor="volume-slider" className="sr-only">
                  Truck load volume
                </label>
                <input
                  id="volume-slider"
                  type="range"
                  min={0}
                  max={VOLUME_TIERS.length - 1}
                  step={1}
                  value={tierIndex}
                  onChange={(e) => setTierIndex(Number(e.target.value))}
                  aria-valuetext={`${tier.label}, ${formatRange(tier.min, tier.max)}`}
                  className="volume-range"
                  style={{ ['--fill' as string]: `${sliderFill}%` }}
                />
                <div className="flex justify-between px-1 text-xs font-semibold text-muted-foreground" aria-hidden="true">
                  {VOLUME_TIERS.map((t) => (
                    <span key={t.id}>{t.short}</span>
                  ))}
                </div>
              </div>
            </fieldset>

            <fieldset disabled={promo} className={cn('mt-8 border-t border-border pt-6', promo && 'opacity-50')}>
              <legend className="text-lg font-extrabold text-navy">2. Add-ons (if needed)</legend>
              <div className="mt-4 flex flex-col gap-3">
                {ADD_ONS.map((a) => {
                  const Icon = a.icon
                  const checked = addOns[a.id]
                  return (
                    <label
                      key={a.id}
                      className={cn(
                        'flex min-h-14 cursor-pointer items-center gap-4 rounded-xl border-2 px-4 py-3 transition has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-navy/30',
                        checked ? 'border-navy bg-accent' : 'border-border hover:border-navy/40',
                      )}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={checked}
                        onChange={(e) => setAddOns((prev) => ({ ...prev, [a.id]: e.target.checked }))}
                      />
                      <span
                        className={cn(
                          'flex size-7 shrink-0 items-center justify-center rounded-md border-2',
                          checked ? 'border-navy bg-navy text-white' : 'border-input bg-white',
                        )}
                        aria-hidden="true"
                      >
                        {checked && <Check className="size-4" strokeWidth={3} />}
                      </span>
                      <Icon className="size-5 shrink-0 text-navy" aria-hidden="true" />
                      <span className="flex-1 font-semibold text-slate-800">{a.label}</span>
                      <span className="font-bold text-navy">{a.price}</span>
                    </label>
                  )
                })}
              </div>
              <div className="mt-4 flex flex-col gap-4">
                <label className="flex flex-col gap-2 text-sm font-semibold text-navy" htmlFor="infestation">Infestation fee
                  <select id="infestation" value={infestation} onChange={(e) => setInfestation(e.target.value as typeof infestation)} className="min-h-12 rounded-lg border border-input bg-white px-3 text-foreground">
                    <option value="none">None</option><option value="standard">Standard (+$75)</option><option value="severe">Severe bedbug / cockroach (+$125)</option>
                  </select>
                </label>
                <label className="flex flex-col gap-2 text-sm font-semibold text-navy" htmlFor="discount">Discount
                  <select id="discount" value={discount} onChange={(e) => setDiscount(e.target.value as typeof discount)} className="min-h-12 rounded-lg border border-input bg-white px-3 text-foreground">
                    <option value="none">None</option><option value="repeat">Repeat customer (10%)</option><option value="community">Military / veteran / first responder / senior (5%)</option>
                  </select>
                </label>
              </div>
            </fieldset>

            <p className="mt-6 flex gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
              <AlertTriangle className="size-5 shrink-0 text-amber-600" aria-hidden="true" />
              <span>
                <strong className="font-bold">Excludes Pianos &amp; Hot Tubs.</strong> Heavy debris
                (concrete/dirt/brick/gravel) requires custom quote.
              </span>
            </p>
          </div>

          <aside
            className="flex flex-col rounded-2xl bg-navy p-6 text-white shadow-xl sm:p-8 lg:sticky lg:top-28 lg:self-start"
            aria-labelledby="estimate-heading"
          >
            <h3 id="estimate-heading" className="text-sm font-bold uppercase tracking-widest text-blue-200">
              Total Estimated Range
            </h3>
            <p className="mt-3 font-heading text-5xl font-black tracking-tight sm:text-6xl" aria-live="polite">
              {formatRange(totalMin, totalMax)}
            </p>
            <dl className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-blue-100">{promo ? 'Curbside pickup promo' : tier.label}</dt>
                <dd className="font-semibold">{promo ? '$50' : formatRange(tier.min, tier.max)}</dd>
              </div>
              {selectedAddOns.map((a) => (
                <div key={a.id} className="flex justify-between gap-4">
                  <dt className="text-blue-100">{a.label}</dt>
                  <dd className="font-semibold">{a.price}</dd>
                </div>
              ))}
              {infestationFee > 0 && <div className="flex justify-between gap-4"><dt className="text-blue-100">Infestation ({infestation})</dt><dd className="font-semibold">+${infestationFee}</dd></div>}
              {discountRate > 0 && <div className="flex justify-between gap-4"><dt className="text-blue-100">{discount === 'repeat' ? 'Repeat customer' : 'Community'} discount</dt><dd className="font-semibold">−{discountRate * 100}%</dd></div>}
            </dl>
            <p className="mt-6 text-sm text-blue-100">
              Final flat rate confirmed on-site before we lift a thing. The price we quote is the price you
              pay.
            </p>
            <a
              href={`/book?${new URLSearchParams({ tier: tier.id, promo: String(promo), sameDay: String(addOns.sameDay), cleanup: String(addOns.cleanup), infestation, discount }).toString()}`}
              className="mt-6 inline-flex min-h-14 items-center justify-center rounded-lg bg-brand px-6 text-lg font-extrabold text-white shadow-lg transition-colors hover:bg-brand-hover"
            >
              Request a Pickup
            </a>
            <a href={emailLink} className="mt-4 text-center text-sm font-semibold text-blue-100 underline underline-offset-4">Or email this estimate</a>
          </aside>
        </div>
      </div>
    </section>
  )
}

function TruckFill({ fill, active }: { fill: number; active: boolean }) {
  return (
    <span className="flex w-full items-end gap-1" aria-hidden="true">
      <span className="relative h-9 flex-1 overflow-hidden rounded-sm border-2 border-navy/70 bg-white">
        <span
          className={cn('absolute inset-y-0 left-0 transition-all', active ? 'bg-brand' : 'bg-navy/30')}
          style={{ width: `${fill}%` }}
        />
      </span>
      <span className="h-6 w-4 rounded-sm rounded-tr-lg border-2 border-navy/70 bg-white" />
    </span>
  )
}
