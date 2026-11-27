import { Phone } from 'lucide-react'
import { SITE } from '@/lib/site'

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white p-3 shadow-[0_-4px_16px_rgb(15_23_42/0.12)] md:hidden">
      <a
        href={SITE.phoneHref}
        className="flex min-h-14 items-center justify-center gap-2 rounded-lg bg-brand text-lg font-extrabold text-white hover:bg-brand-hover"
      >
        <Phone className="size-5" aria-hidden="true" />
        Call {SITE.phone}
      </a>
    </div>
  )
}
