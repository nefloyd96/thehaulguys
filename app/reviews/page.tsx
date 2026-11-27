import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { CtaButtons } from '@/components/site/cta-buttons'
import { SocialProof } from '@/components/site/social-proof'
import { PreFooterCta } from '@/components/site/site-footer'

export const metadata: Metadata = {
  title: 'Reviews & Before-and-After Results',
  description: 'See real before-and-after junk removal results and reviews from Springfield, MO neighbors.',
}

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Real Jobs, Real Neighbors"
        description="Don't take our word for it. Here's what Springfield-area customers say, plus a look at the before and after."
        crumbs={[{ label: 'Reviews' }]}
      >
        <CtaButtons />
      </PageHero>
      <SocialProof />
      <PreFooterCta />
    </>
  )
}
