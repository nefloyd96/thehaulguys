import type { Metadata } from 'next'
import Image from 'next/image'
import { BadgeDollarSign, MapPin, ShieldCheck, Timer, Users } from 'lucide-react'
import { SERVICE_AREA, SITE } from '@/lib/site'
import { PageHero } from '@/components/site/page-hero'
import { CtaButtons } from '@/components/site/cta-buttons'
import { CommunityPromise } from '@/components/site/offers'
import { PreFooterCta } from '@/components/site/site-footer'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'TheHaulGuys is a locally owned, fully insured junk removal company in Springfield, MO that gives 5% of profits back to the community.',
}

const VALUES = [
  { title: 'Flat rates, always', body: 'The price we quote is the price you pay. No fuel fees or fine print.', icon: BadgeDollarSign },
  { title: 'Fast turnaround', body: 'Most jobs are scheduled within 24 hours, often the same day.', icon: Timer },
  { title: 'Fully insured', body: 'Your home and property are protected on every single job.', icon: ShieldCheck },
  { title: 'Respectful crews', body: 'On time, uniformed, careful and judgment-free. Every time.', icon: Users },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Locally Owned. Honestly Priced."
        description="We started TheHaulGuys because hauling junk shouldn't come with surprise fees and runaround. Just a fair price and a crew that shows up."
        crumbs={[{ label: 'About' }]}
      >
        <CtaButtons />
      </PageHero>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg ring-1 ring-border">
            <Image
              src="/images/hero-crew.png"
              alt="The TheHaulGuys crew loading a truck in Springfield, MO"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">Our Story</p>
            <h2 className="mt-2 text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl">
              Built on a Simple Promise
            </h2>
            <div className="mt-4 flex flex-col gap-4 text-pretty text-lg text-muted-foreground">
              <p>
                {SITE.owner} founded TheHaulGuys right here in Springfield with one rule: tell people the real price
                up front, then show up and do the work right.
              </p>
              <p>
                Today we help homeowners, landlords, contractors and families across the Ozarks clear out
                everything from a single recliner to an entire estate, and we give 5% of our profits back to
                the neighbors who keep us busy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl">What We Stand For</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => {
              const Icon = v.icon
              return (
                <li key={v.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-navy">{v.title}</h3>
                  <p className="mt-1 text-pretty text-muted-foreground">{v.body}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <CommunityPromise />

      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">Service Area</p>
          <h2 className="mt-2 text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl">
            Springfield &amp; a 50-Mile Radius
          </h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {SERVICE_AREA.map((town) => (
              <li
                key={town}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-semibold text-navy ring-1 ring-border"
              >
                <MapPin className="size-4 text-brand" aria-hidden="true" />
                {town}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-muted-foreground">
            Don&apos;t see your town? Call{' '}
            <a href={SITE.phoneHref} className="font-bold text-brand hover:text-brand-hover">
              {SITE.phone}
            </a>{' '}
            and we&apos;ll let you know.
          </p>
        </div>
      </section>

      <PreFooterCta />
    </>
  )
}
