import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { CtaButtons } from '@/components/site/cta-buttons'
import { Estimator } from '@/components/site/estimator'
import { DiscountOffers } from '@/components/site/offers'
import { PreFooterCta } from '@/components/site/site-footer'

export const metadata: Metadata = {
  title: 'Flat-Rate Junk Removal Pricing',
  description:
    'Transparent flat-rate junk removal pricing in Springfield, MO. Minimum $95, 1/4 truck $150-$225, 1/2 truck $250-$350, full truck $450-$600.',
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Flat Rates. No Hidden Fees."
        description="You pay for the space your junk takes up in our truck. Labor, loading, hauling and disposal are always included."
        crumbs={[{ label: 'Pricing' }]}
      >
        <CtaButtons />
      </PageHero>
      <Estimator />
      <DiscountOffers />
      <PreFooterCta />
    </>
  )
}
