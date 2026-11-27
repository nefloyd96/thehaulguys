import Image from 'next/image'
import Link from 'next/link'
import { BadgeCheck, Phone, ShieldCheck, Star } from 'lucide-react'
import { SITE } from '@/lib/site'
import { QuickQuoteForm } from './quick-quote-form'

const TRUST_POINTS = ['Upfront flat rates', 'Same-day available', 'Locally owned & insured']

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy">
      <Image
        src="/images/hero-crew.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-navy-deep via-navy/95 to-navy/70" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <div className="text-white">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/20">
            <span className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </span>
            Rated 5.0 by Springfield neighbors
          </p>
          <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Flat Rates, Fast Hauls, <span className="text-red-500">No B.S.</span>
          </h1>
          <h2 className="mt-5 max-w-xl text-pretty font-sans text-lg font-medium text-blue-100 sm:text-xl">
            Springfield&apos;s Trusted Junk Removal &amp; Light Demolition{' '}
            <span className="whitespace-nowrap">
              | Starting at <strong className="font-extrabold text-white">$95</strong>
            </span>
          </h2>

          <ul className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {TRUST_POINTS.map((p) => (
              <li key={p} className="flex items-center gap-2 font-medium text-white">
                <BadgeCheck className="size-5 shrink-0 text-red-400" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.phoneHref}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-brand px-7 text-lg font-extrabold text-white shadow-lg transition-colors hover:bg-brand-hover"
            >
              <Phone className="size-5" aria-hidden="true" />
              Call {SITE.phone}
            </a>
            <Link
              href="/pricing"
              className="inline-flex min-h-14 items-center justify-center rounded-lg bg-white/10 px-7 text-lg font-bold text-white ring-1 ring-white/30 transition-colors hover:bg-white/20"
            >
              See Flat Rates
            </Link>
          </div>
        </div>

        <div id="quote" className="scroll-mt-24 rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
          <div className="mb-6">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Free &amp; No Obligation
            </p>
            <h3 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">Get Your Quick Quote</h3>
            <p className="mt-1 text-sm text-muted-foreground">Three fields. One flat price. Zero surprises.</p>
          </div>
          <QuickQuoteForm />
        </div>
      </div>
    </section>
  )
}
