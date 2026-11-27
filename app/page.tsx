import { Hero } from '@/components/site/hero'
import { Services } from '@/components/site/services'
import { PricingTeaser } from '@/components/site/pricing-teaser'
import { HowItWorks } from '@/components/site/how-it-works'
import { PreFooterCta } from '@/components/site/site-footer'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <PricingTeaser />
      <PreFooterCta />
    </>
  )
}
