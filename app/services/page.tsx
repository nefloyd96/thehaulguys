import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { CtaButtons } from '@/components/site/cta-buttons'
import { ServiceCards } from '@/components/site/services'
import { HowItWorks } from '@/components/site/how-it-works'
import { PreFooterCta } from '@/components/site/site-footer'

export const metadata: Metadata = {
  title: 'Junk Removal & Hauling Services',
  description:
    'Junk removal, trailer drop-off, construction clean up, estate clean outs, light demolition and storm debris removal in Springfield, MO.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="One Call Clears It All"
        description="From a single couch to a full estate, we do the heavy lifting so you don't have to. Pick a service to see what's included."
        crumbs={[{ label: 'Services' }]}
      >
        <CtaButtons />
      </PageHero>
      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <ServiceCards />
          <p className="mt-8 rounded-xl bg-white p-4 text-sm text-muted-foreground ring-1 ring-border">
            <strong className="text-navy">Policy note:</strong> We do not haul pianos or hot tubs. Heavy debris
            (concrete, dirt, brick, gravel) requires a custom quote.
          </p>
        </div>
      </section>
      <HowItWorks />
      <PreFooterCta />
    </>
  )
}
