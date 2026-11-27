import Image from 'next/image'
import { BadgeDollarSign, HandHeart, MapPin, Quote, Star, Timer, Truck } from 'lucide-react'

const STATS = [
  { value: '500+', label: 'Local Hauls', icon: Truck },
  { value: '100%', label: 'Flat Rates', icon: BadgeDollarSign },
  { value: '5%', label: 'Given Back to Springfield', icon: HandHeart },
  { value: '<24hr', label: 'Turnaround', icon: Timer },
]

const TRANSFORMATIONS = [
  { src: '/images/ba-yard.png', title: 'Yard Cleanup', detail: 'Storm debris & brush, Nixa' },
  { src: '/images/ba-garage.png', title: 'Garage Cleanout', detail: 'Two-car garage, Springfield' },
  { src: '/images/ba-shed.png', title: 'Shed Demolition', detail: 'Tear-down & haul, Republic' },
]

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    city: 'Springfield, MO',
    quote:
      'Deon gave me a flat rate over the phone and that was exactly what I paid. No fuel fees, no surprise add-ons. Garage was empty in under two hours.',
    highlight: 'Upfront flat rate',
  },
  {
    name: 'Robert T.',
    city: 'Ozark, MO',
    quote:
      'Called in the morning after the storm, they were in my yard by 2pm. Hauled off a mountain of branches. Fast, friendly and honest crew.',
    highlight: 'Same-day service',
  },
  {
    name: 'Linda K.',
    city: 'Willard, MO',
    quote:
      'As a retired teacher I got the senior discount without even having to ask twice. Cleared out my late mother\u2019s home with real care.',
    highlight: 'Senior discount used',
  },
]

export function SocialProof() {
  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <ul className="flex flex-wrap justify-center gap-3 md:gap-4">
          {STATS.map((s) => {
            const Icon = s.icon
            return (
              <li
                key={s.label}
                className="flex min-w-[calc(50%-0.375rem)] flex-1 items-center gap-3 rounded-2xl bg-navy px-4 py-4 text-white shadow-md sm:min-w-56 sm:flex-none sm:px-6"
              >
                <Icon className="size-8 shrink-0 text-red-400" aria-hidden="true" />
                <span className="flex flex-col">
                  <span className="font-heading text-2xl font-black leading-none sm:text-3xl">{s.value}</span>
                  <span className="mt-1 text-xs font-semibold text-blue-100 sm:text-sm">{s.label}</span>
                </span>
              </li>
            )
          })}
        </ul>

        <div className="mt-16 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">Real Jobs, Real Results</p>
          <h2 className="mt-2 text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl md:text-5xl">
            Before &amp; After
          </h2>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRANSFORMATIONS.map((t) => (
            <li key={t.title} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-border">
              <div className="relative aspect-[4/3]">
                <Image
                  src={t.src}
                  alt={`${t.title} before and after: ${t.detail}`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-md bg-slate-900/80 px-2.5 py-1 text-xs font-bold uppercase text-white">
                  Before
                </span>
                <span className="absolute top-3 right-3 rounded-md bg-brand px-2.5 py-1 text-xs font-bold uppercase text-white">
                  After
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-extrabold text-navy">{t.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4" aria-hidden="true" />
                  {t.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">Customer Reviews</p>
          <h2 className="mt-2 text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl md:text-5xl">
            Your Neighbors Say It Best
          </h2>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li key={t.name} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
              <div className="flex items-center justify-between">
                <span className="flex gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-5 fill-current" aria-hidden="true" />
                  ))}
                </span>
                <Quote className="size-8 text-red-100" aria-hidden="true" />
              </div>
              <blockquote className="mt-4 flex-1 text-pretty text-slate-700">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <span className="mt-4 self-start rounded-full bg-accent px-3 py-1 text-xs font-bold text-navy">
                {t.highlight}
              </span>
              <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                <span className="flex size-11 items-center justify-center rounded-full bg-navy font-heading font-bold text-white">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-bold text-navy">{t.name}</span>
                  <span className="block text-sm text-muted-foreground">{t.city}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
