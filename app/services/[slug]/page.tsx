import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { CheckCircle2, ChevronDown } from 'lucide-react'
import { SERVICES, getService } from '@/lib/services'
import { PageHero } from '@/components/site/page-hero'
import { CtaButtons } from '@/components/site/cta-buttons'
import { ServiceCards } from '@/components/site/services'
import { HowItWorks } from '@/components/site/how-it-works'
import { PricingTeaser } from '@/components/site/pricing-teaser'
import { QuoteCard } from '@/components/site/quote-card'
import { PreFooterCta } from '@/components/site/site-footer'

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  return { title: service.title, description: service.description }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  return (
    <>
      <PageHero
        eyebrow={service.tag}
        title={service.title}
        description={service.description}
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.navLabel }]}
      >
        <CtaButtons />
      </PageHero>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg ring-1 ring-border">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <h2 className="text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl">
              What&apos;s Included
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">{service.intro}</p>
            <h3 className="mt-8 text-sm font-bold uppercase tracking-widest text-brand">What we take</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {service.weTake.map((item) => (
                <li key={item} className="flex items-start gap-2 font-medium text-slate-700">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-sm font-bold uppercase tracking-widest text-brand">Perfect for</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {service.idealFor.map((item) => (
                <li key={item} className="rounded-full bg-accent px-3 py-1.5 text-sm font-bold text-navy">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PricingTeaser title={`Flat Rates for ${service.navLabel}`} />
      <HowItWorks />

      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">Questions</p>
            <h2 className="mt-2 text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl">
              {service.navLabel} FAQs
            </h2>
            <div className="mt-8 flex flex-col gap-3">
              {service.faqs.map((f) => (
                <details key={f.q} className="group rounded-xl bg-white ring-1 ring-border open:shadow-sm">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-bold text-navy [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="px-5 pb-5 text-pretty text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <QuoteCard />
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl">Other Services</h2>
          <div className="mt-8">
            <ServiceCards exclude={service.slug} />
          </div>
        </div>
      </section>

      <PreFooterCta />
    </>
  )
}
