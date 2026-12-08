'use client'

import { useState } from 'react'
import { Camera, Mail, X } from 'lucide-react'
import { SITE } from '@/lib/site'

export function AiPhotoQuote() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="fixed right-4 bottom-24 z-40 inline-flex min-h-14 items-center gap-2 rounded-full bg-navy px-5 text-sm font-bold text-white shadow-2xl ring-4 ring-white md:bottom-6" aria-expanded={open} aria-controls="photo-quote-panel">
        <Camera className="size-5" aria-hidden="true" /> Photo Quote
      </button>
      {open && (
        <section id="photo-quote-panel" aria-labelledby="photo-quote-title" className="fixed right-4 bottom-24 z-50 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-4 rounded-2xl bg-white p-5 text-foreground shadow-2xl ring-1 ring-border md:bottom-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id="photo-quote-title" className="text-lg font-extrabold text-navy">Request a photo quote</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close photo quote" className="inline-flex size-11 items-center justify-center rounded-lg hover:bg-surface"><X className="size-5" /></button>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">Online photo estimates are not available yet. Email your photos and pickup details to {SITE.owner}, or call for a quote.</p>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Photo quote request')}&body=${encodeURIComponent('Hi Deon,\n\nPlease find my photos attached.\n\nName:\nPhone:\nPickup address and ZIP:\nPreferred date:')}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand px-4 font-bold text-white hover:bg-brand-hover"><Mail className="size-5" aria-hidden="true" /> Email photos to {SITE.owner}</a>
          <a href={SITE.phoneHref} className="min-h-12 text-center font-semibold text-navy underline underline-offset-4">Call {SITE.phone}</a>
        </section>
      )}
    </>
  )
}
