import Link from 'next/link'
import { Backpack, CalendarDays, HandHeart, Medal, Repeat, Users, Utensils } from 'lucide-react'

const BADGES = [
  {
    value: '10% Off',
    label: 'Repeat Customers',
    description: 'Thanks for coming back. Every haul after your first.',
    icon: Repeat,
  },
  {
    value: '5% Off',
    label: 'Military, Veterans, First Responders & Seniors',
    description: 'A small thank-you to those who serve and have served.',
    icon: Medal,
  },
]

const IMPACT: { label: string; icon: typeof Utensils }[] = [
  { label: 'Feed the homeless', icon: Utensils },
  { label: 'Support single parents', icon: Users },
  { label: 'Back-to-school items for kids', icon: Backpack },
]

export function DiscountOffers() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">Discounts &amp; Deals</p>
          <h2 className="mt-2 text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl md:text-5xl">
            Fair Prices Get Even Better
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {BADGES.map((b) => {
            const Icon = b.icon
            return (
              <div key={b.label} className="flex flex-col rounded-2xl border-2 border-navy/15 bg-accent p-6">
                <Icon className="size-10 text-navy" aria-hidden="true" />
                <p className="mt-4 font-heading text-4xl font-black text-brand">{b.value}</p>
                <h3 className="mt-1 text-lg font-extrabold text-navy">{b.label}</h3>
                <p className="mt-2 text-muted-foreground">{b.description}</p>
              </div>
            )
          })}

          <div className="flex flex-col rounded-2xl bg-brand p-6 text-white shadow-lg">
            <CalendarDays className="size-10" aria-hidden="true" />
            <p className="mt-4 font-heading text-4xl font-black">$50</p>
            <h3 className="mt-1 text-lg font-extrabold">Curbside Pickup (1 Item)</h3>
            <p className="mt-2 text-red-50">On the 1st Saturday of every month. Set it at the curb and we&apos;ll grab it.</p>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-12 items-center justify-center self-start rounded-lg bg-white px-5 font-bold text-brand hover:bg-red-50"
            >
              Reserve a Spot
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CommunityPromise() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 rounded-2xl bg-navy p-6 text-white sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <HandHeart className="size-12 text-red-400" aria-hidden="true" />
            <h2 className="mt-4 text-balance text-2xl font-black sm:text-3xl">Our Community Promise</h2>
            <p className="mt-3 text-pretty text-lg text-blue-100">
              5% of profits go directly back into Springfield, MO to feed the homeless, support single parents,
              and provide back-to-school items for local kids.
            </p>
          </div>
          <ul className="grid gap-3">
            {IMPACT.map((i) => {
              const Icon = i.icon
              return (
                <li key={i.label} className="flex min-h-14 items-center gap-4 rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-semibold">{i.label}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
