import { ShieldCheck } from 'lucide-react'
import { QuickQuoteForm } from './quick-quote-form'

export function QuoteCard({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-border sm:p-8 ${className}`}>
      <div className="mb-6">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Free &amp; No Obligation
        </p>
        <h2 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">Get Your Quick Quote</h2>
        <p className="mt-1 text-sm text-muted-foreground">Three fields. One flat price. Zero surprises.</p>
      </div>
      <QuickQuoteForm />
    </div>
  )
}
