import Link from 'next/link'
import { Phone } from 'lucide-react'
import { SITE } from '@/lib/site'

export function CtaButtons({ quoteLabel = 'Get Free Quote' }: { quoteLabel?: string }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={SITE.phoneHref}
        className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-brand px-7 text-lg font-extrabold text-white shadow-lg transition-colors hover:bg-brand-hover"
      >
        <Phone className="size-5" aria-hidden="true" />
        Call {SITE.phone}
      </a>
      <Link
        href="/pricing#estimator"
        className="inline-flex min-h-14 items-center justify-center rounded-lg bg-white/10 px-7 text-lg font-bold text-white ring-1 ring-white/30 transition-colors hover:bg-white/20"
      >
        {quoteLabel}
      </Link>
    </div>
  )
}
