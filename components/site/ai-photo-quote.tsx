'use client'

import { useEffect, useRef, useState } from 'react'
import { Bot, Camera, CheckCircle2, ImageUp, Loader2, RotateCcw, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SITE, VOLUME_TIERS, formatRange } from '@/lib/site'

type Stage = 'upload' | 'analyzing' | 'result' | 'booked'

const DETECTED_ITEMS = [
  ['Sofa / sectional', 'Cardboard boxes', 'Bagged household trash'],
  ['Mattress & box spring', 'Dresser', 'Misc. clutter'],
  ['Old appliances', 'Scrap lumber', 'Yard debris bags'],
]

const fieldClass =
  'block min-h-12 w-full rounded-lg border border-input bg-white px-4 text-base outline-none focus:border-navy focus:ring-3 focus:ring-navy/20'

export function AiPhotoQuote() {
  const [open, setOpen] = useState(false)
  const [stage, setStage] = useState<Stage>('upload')
  const [preview, setPreview] = useState<string | null>(null)
  const [resultIndex, setResultIndex] = useState(1)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  function handleFile(file: File | undefined) {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => setPreview(typeof reader.result === 'string' ? reader.result : null)
    reader.readAsDataURL(file)
    setResultIndex(1 + (file.size % 3))
    setStage('analyzing')
    timerRef.current = setTimeout(() => setStage('result'), 2200)
  }

  function reset() {
    if (timerRef.current) clearTimeout(timerRef.current)
    setPreview(null)
    setStage('upload')
  }

  const tier = VOLUME_TIERS[resultIndex]
  const items = DETECTED_ITEMS[resultIndex - 1]

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          'fixed right-4 bottom-24 z-40 inline-flex min-h-14 items-center gap-2 rounded-full bg-navy pr-5 pl-4 text-sm font-bold text-white shadow-2xl ring-4 ring-white transition hover:bg-navy-deep md:bottom-6',
          open && 'pointer-events-none opacity-0',
        )}
        aria-haspopup="dialog"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-brand">
          <Camera className="size-4" aria-hidden="true" />
        </span>
        <span className="sm:hidden">AI Photo Quote</span>
        <span className="hidden sm:inline">Instant AI Photo Quote</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-quote-title"
          className="fixed inset-x-0 bottom-0 z-50 flex max-h-[90dvh] flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl ring-1 ring-black/10 animate-in slide-in-from-bottom-8 fade-in sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[400px] sm:rounded-2xl"
        >
          <div className="flex items-center gap-3 bg-navy px-4 py-3 text-white">
            <span className="flex size-10 items-center justify-center rounded-full bg-brand">
              <Bot className="size-5" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <h2 id="ai-quote-title" className="font-heading text-base font-extrabold">
                HaulBot Photo Estimator
              </h2>
              <p className="text-xs text-blue-200">Instant AI estimate &middot; Booked with {SITE.owner}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex size-12 items-center justify-center rounded-lg hover:bg-white/10"
              aria-label="Close photo estimator"
              autoFocus
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-surface p-4" aria-live="polite">
            <BotBubble>Upload a picture of your junk pile or room for an instant estimate!</BotBubble>

            {stage === 'upload' && (
              <div
                onDragOver={(e) => {
                  e.preventDefault()
                  setDragging(true)
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setDragging(false)
                  handleFile(e.dataTransfer.files?.[0])
                }}
                className={cn(
                  'rounded-xl border-2 border-dashed p-6 text-center transition',
                  dragging ? 'border-brand bg-red-50' : 'border-input bg-white',
                )}
              >
                <ImageUp className="mx-auto size-10 text-navy" aria-hidden="true" />
                <p className="mt-2 font-semibold text-navy">Drag &amp; drop a photo here</p>
                <p className="text-sm text-muted-foreground">or snap one with your phone</p>
                <input
                  ref={inputRef}
                  id="ai-photo-input"
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="sr-only"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <label
                  htmlFor="ai-photo-input"
                  className="mt-4 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-5 font-bold text-white hover:bg-brand-hover"
                >
                  <Camera className="size-5" aria-hidden="true" />
                  Take or Upload Photo
                </label>
              </div>
            )}

            {preview && stage !== 'upload' && (
              <div className="ml-auto w-3/4 overflow-hidden rounded-xl rounded-br-sm shadow-sm ring-1 ring-border">
                {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
                <img src={preview} alt="Your uploaded junk photo" className="aspect-[4/3] w-full object-cover" />
              </div>
            )}

            {stage === 'analyzing' && (
              <BotBubble>
                <span className="flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin text-brand" aria-hidden="true" />
                  Analyzing items and estimating truck space...
                </span>
              </BotBubble>
            )}

            {(stage === 'result' || stage === 'booked') && (
              <BotBubble>
                <p className="font-semibold text-navy">Here&apos;s what I see:</p>
                <ul className="mt-2 list-inside list-disc text-sm text-slate-700">
                  {items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-accent p-3">
                    <p className="text-xs font-semibold text-muted-foreground">Truck Space</p>
                    <p className="font-heading text-lg font-black text-navy">{tier.label}</p>
                  </div>
                  <div className="rounded-lg bg-red-50 p-3">
                    <p className="text-xs font-semibold text-muted-foreground">Est. Price</p>
                    <p className="font-heading text-lg font-black text-brand">{formatRange(tier.min, tier.max)}</p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Final flat rate confirmed on-site. No hidden fees.
                </p>
              </BotBubble>
            )}

            {stage === 'result' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setStage('booked')
                }}
                className="space-y-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-border"
              >
                <p className="font-bold text-navy">Book this haul with {SITE.owner}</p>
                <div>
                  <label htmlFor="ai-name" className="mb-1 block text-sm font-semibold text-slate-700">
                    Name
                  </label>
                  <input id="ai-name" name="name" autoComplete="name" required className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="ai-phone" className="mb-1 block text-sm font-semibold text-slate-700">
                    Phone Number
                  </label>
                  <input
                    id="ai-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ai-zip" className="mb-1 block text-sm font-semibold text-slate-700">
                    Zip Code
                  </label>
                  <input
                    id="ai-zip"
                    name="zip"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    pattern="[0-9]{5}"
                    maxLength={5}
                    required
                    className={fieldClass}
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-12 w-full rounded-lg bg-brand font-extrabold text-white hover:bg-brand-hover"
                >
                  Book with {SITE.owner}
                </button>
              </form>
            )}

            {stage === 'booked' && (
              <BotBubble>
                <span className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-600" aria-hidden="true" />
                  <span>
                    You&apos;re on the schedule! {SITE.owner} will call you shortly to confirm your flat rate
                    and pickup time.
                  </span>
                </span>
              </BotBubble>
            )}
          </div>

          {stage !== 'upload' && stage !== 'analyzing' && (
            <div className="border-t border-border bg-white p-3">
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold text-navy hover:bg-surface"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                Start over with a new photo
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}

function BotBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy text-white">
        <Bot className="size-4" aria-hidden="true" />
      </span>
      <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-white p-3 text-sm text-slate-800 shadow-sm ring-1 ring-border">
        {children}
      </div>
    </div>
  )
}
