'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export type BookingDecisionState = { message: string }

export async function decideBooking(_previous: BookingDecisionState, form: FormData): Promise<BookingDecisionState> {
  const id = form.get('bookingId')
  const decision = form.get('decision')
  if (typeof id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) || (decision !== 'approved' && decision !== 'denied')) {
    return { message: 'Invalid request. Refresh the page and try again.' }
  }

  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user?.email_confirmed_at) return { message: 'Please sign in with a confirmed admin account.' }
  const { data: isAdmin, error: adminError } = await supabase.rpc('is_admin')
  if (adminError || isAdmin !== true) return { message: 'You are not authorized to review requests.' }

  const { data, error } = await supabase.from('bookings')
    .update({ status: decision })
    .eq('id', id)
    .eq('status', 'pending')
    .select('id')
    .maybeSingle()
  if (error) return { message: 'The request could not be updated. Please try again.' }
  if (!data) {
    revalidatePath('/admin')
    return { message: 'This request is no longer pending. Refresh to see its current status.' }
  }

  revalidatePath('/admin')
  revalidatePath('/dashboard')
  return { message: '' }
}
