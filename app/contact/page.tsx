import type { Metadata } from 'next'
import { Camera, Mail, MapPin, Phone } from 'lucide-react'
import { SITE } from '@/lib/site'
import { PageHero } from '@/components/site/page-hero'
import { QuoteCard } from '@/components/site/quote-card'

export const metadata: Metadata = {
  title: 'Get a Free Quote',
  description: `Get a free flat-rate junk removal quote in Springfield, MO. Call ${SITE.phone} or fill out the quick form.`,
}

const CONTACT_METHODS = [
  { label: 'Call or text', value: SITE.phone, href: SITE.phoneHref, icon: Phone },
  { label: 'Email', value: SITE.email, href: `mailto:${SITE.email}`, icon: Mail },
  { label: 'Service area', value: SITE.area, icon: MapPin },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get Your Free Flat-Rate Quote"
        description="Tell us what needs to go and when. We'll get back to you fast with one honest price."
        crumbs={[{ label: 'Contact' }]}
      />
      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <QuoteCard />
          <div className="flex flex-col gap-4">
            <ul className="flex flex-col gap-3">
              {CONTACT_METHODS.map((m) => {
                const Icon = m.icon
                const body = (
                  <>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold uppercase tracking-wider text-muted-foreground">
                        {m.label}
                      </span>
                      <span className="block break-words text-lg font-extrabold text-navy">{m.value}</span>
                    </span>
                  </>
                )
                return (
                  <li key={m.label}>
                    {m.href ? (
                      <a
                        href={m.href}
                        className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-border transition hover:ring-brand/50"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-border">{body}</div>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="rounded-2xl bg-navy p-6 text-white">
              <Camera className="size-8 text-red-400" aria-hidden="true" />
              <h2 className="mt-3 text-xl font-extrabold">Faster: Snap a Photo</h2>
              <p className="mt-1 text-blue-100">
                Tap the <strong className="text-white">AI Photo Quote</strong> button in the corner, upload a picture
                of your junk, and get an instant estimate.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
