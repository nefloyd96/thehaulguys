import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { VOLUME_TIERS, formatRange } from '@/lib/site'

export function PricingTeaser({ title = 'Simple, Flat-Rate Pricing' }: { title?: string }) {
  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">Priced by Truck Space</p>
            <h2 className="mt-2 text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl">{title}</h2>
          </div>
          <Link
            href="/pricing"
            className="inline-flex min-h-12 items-center gap-2 self-start font-bold text-brand hover:text-brand-hover md:self-auto"
          >
            Try the cost estimator
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {VOLUME_TIERS.map((t) => (
            <li key={t.id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-border">
              <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{t.label}</p>
              <p className="mt-2 font-heading text-2xl font-black text-navy sm:text-3xl">{formatRange(t.min, t.max)}</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-accent" aria-hidden="true">
                <div className="h-full rounded-full bg-brand" style={{ width: `${t.fill}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
