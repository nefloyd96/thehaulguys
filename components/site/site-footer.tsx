import Link from 'next/link'
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { SITE } from '@/lib/site'
import { SERVICES } from '@/lib/services'
import { Logo } from './logo'

const PRICING = [
  ['Minimum Charge', '$95'],
  ['1/4 Truck', '$150 – $225'],
  ['1/2 Truck', '$250 – $350'],
  ['Full Truck', '$450 – $600'],
  ['Repeat Customers', '10% Off'],
  ['Military / Vets / Seniors', '5% Off'],
]

export function PreFooterCta() {
  return (
    <section className="bg-navy py-14 md:py-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center">
        <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
          Ready to Clear the Clutter?
        </h2>
        <p className="mt-3 text-xl font-semibold text-red-300">No Hidden Fees, Guaranteed.</p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href={SITE.phoneHref}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-brand px-8 text-lg font-extrabold text-white shadow-lg hover:bg-brand-hover"
          >
            <Phone className="size-5" aria-hidden="true" />
            Call {SITE.phone}
          </a>
          <Link
            href="/pricing#estimator"
            className="inline-flex min-h-14 items-center justify-center rounded-lg bg-white/10 px-8 text-lg font-extrabold text-white ring-2 ring-white/30 hover:bg-white/20"
          >
            Get Free Fast Quote
          </Link>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-blue-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo inverted />
          <p className="mt-3 font-heading font-bold text-white">{SITE.slogan}</p>
          <ul className="mt-5 flex flex-col gap-1 text-sm">
            <li className="flex min-h-10 items-center gap-2">
              <MapPin className="size-4 shrink-0 text-red-400" aria-hidden="true" />
              Springfield, MO + 50mi radius
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="flex min-h-12 items-center gap-2 hover:text-white">
                <Mail className="size-4 shrink-0 text-red-400" aria-hidden="true" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.phoneHref} className="flex min-h-12 items-center gap-2 font-bold text-white">
                <Phone className="size-4 shrink-0 text-red-400" aria-hidden="true" />
                {SITE.phone}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Services">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Services</h2>
          <ul className="mt-4 flex flex-col">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="flex min-h-12 items-center text-sm hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Pricing &amp; Discounts</h2>
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            {PRICING.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-white/10 pb-2">
                <dt>{k}</dt>
                <dd className="font-semibold text-white">{v}</dd>
              </div>
            ))}
          </dl>
          <Link href="/pricing" className="mt-2 inline-flex min-h-12 items-center text-sm font-bold text-red-300 hover:text-red-200">
            Open the estimator &rarr;
          </Link>
        </div>

        <div className="rounded-2xl border-2 border-brand/60 bg-white/5 p-5">
          <ShieldCheck className="size-9 text-red-400" aria-hidden="true" />
          <h2 className="mt-3 font-heading text-lg font-black text-white">Our Ironclad Guarantee</h2>
          <p className="mt-2 text-sm">
            The rate we quote is <strong className="text-white">final</strong>. No hidden fuel charges, no
            surprise surcharges, no fine print.
          </p>
          <p className="mt-3 text-xs text-blue-200">
            Policy note: We do not haul pianos or hot tubs. Heavy debris (concrete, dirt, brick, gravel) requires
            a custom quote.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-sm md:flex-row">
          <p>&copy; {new Date().getFullYear()} TheHaulGuys. All rights reserved.</p>
          <p className="text-center">
            A Digital Experience by{' '}
            <a
              href="https://drvnresults.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              DRVN Results
            </a>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-2">
            <a href="#" className="inline-flex min-h-12 items-center px-2 hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="inline-flex min-h-12 items-center px-2 hover:text-white">
              Terms
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/15 px-3 py-1.5 text-xs font-bold text-green-300 ring-1 ring-green-500/30">
              <ShieldCheck className="size-4" aria-hidden="true" />
              Fully Insured
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
