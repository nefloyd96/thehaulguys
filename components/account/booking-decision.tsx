'use client'

import { useActionState } from 'react'
import { decideBooking } from '@/app/admin/actions'

export function BookingDecision({ bookingId }: { bookingId: string }) {
  const [state, action, pending] = useActionState(decideBooking, { message: '' })

  return <form action={action} className="mt-4 flex flex-wrap items-center gap-3">
    <input type="hidden" name="bookingId" value={bookingId} />
    <button type="submit" name="decision" value="approved" disabled={pending} className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground disabled:opacity-50">Approve</button>
    <button type="submit" name="decision" value="denied" disabled={pending} className="inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 text-sm font-bold text-foreground disabled:opacity-50">Deny</button>
    {pending && <span role="status" className="text-sm text-muted-foreground">Saving decision...</span>}
    {state.message && <p role="alert" className="w-full text-sm text-destructive">{state.message}</p>}
  </form>
}
