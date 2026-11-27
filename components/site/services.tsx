import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '@/lib/services'

export function ServiceCards({ exclude }: { exclude?: string }) {
  const list = exclude ? SERVICES.filter((s) => s.slug !== exclude) : SERVICES
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => {
        const Icon = s.icon
        return (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-brand"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex size-14 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-brand">
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-brand">{s.tag}</span>
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-navy">{s.title}</h3>
              <p className="mt-2 flex-1 text-pretty text-muted-foreground">{s.description}</p>
              <span className="mt-5 inline-flex min-h-12 items-center gap-2 font-bold text-brand group-hover:text-brand-hover">
                Learn more
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export function Services() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-brand">What We Haul</p>
            <h2 className="mt-2 text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl md:text-5xl">
              One Call Clears It All
            </h2>
          </div>
          <p className="max-w-md text-pretty text-lg text-muted-foreground">
            From a single couch to a full estate, we do the heavy lifting so you don&apos;t have to.
          </p>
        </div>
        <div className="mt-10">
          <ServiceCards />
        </div>
      </div>
    </section>
  )
}
