'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { VOLUME_TIERS } from '@/lib/site'

export type RequestState = { message: string; success: boolean }

export async function submitPickupRequest(_previous: RequestState, form: FormData): Promise<RequestState> {
  const fail = (message: string): RequestState => ({ message, success: false })
  const read = (name: string) => {
    const value = form.get(name)
    return typeof value === 'string' ? value : ''
  }
  const date = read('date')
  const slot = read('slot')
  const address = read('address').trim()
  const zip = read('zip').trim()
  const tier = VOLUME_TIERS.find((item) => item.id === read('tier'))
  const promoValue = read('promo')
  const sameDayValue = read('sameDay')
  const cleanupValue = read('cleanup')
  const infestation = read('infestation')
  const discount = read('discount')
  const validBoolean = (value: string) => value === 'true' || value === 'false'
  if (!tier || ![promoValue, sameDayValue, cleanupValue].every(validBoolean) || !['none', 'standard', 'severe'].includes(infestation) || !['none', 'repeat', 'community'].includes(discount)) return fail('Your estimate is invalid. Please return to pricing and try again.')
  if (!['morning', 'afternoon', 'evening'].includes(slot) || address.length < 3 || address.length > 200 || !/^\d{5}$/.test(zip)) return fail('Please enter a valid time, street address, and five-digit ZIP code.')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail('Please choose a valid date.')
  const requestedDate = new Date(`${date}T12:00:00Z`)
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  if (Number.isNaN(requestedDate.getTime()) || requestedDate.toISOString().slice(0, 10) !== date || date < today) return fail('Please choose a valid date that has not passed.')
  const promo = promoValue === 'true'
  if (promo && (requestedDate.getUTCDay() !== 6 || requestedDate.getUTCDate() > 7)) return fail('The curbside promotion is available on the first Saturday of each month.')

  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user || !user.email_confirmed_at) return fail('Please sign in with a confirmed email address before requesting a pickup.')
  const { data: blocks, error: availabilityError } = await supabase.from('availability_blocks').select('time_slot').eq('blocked_date', date).in('time_slot', [slot, 'all_day'])
  if (availabilityError) return fail('Availability could not be checked. Please try again or call us.')
  if (blocks.length) return fail('That time is unavailable. Please choose another time or call us.')

  const sameDay = !promo && sameDayValue === 'true'
  const cleanup = !promo && cleanupValue === 'true'
  const selectedInfestation = promo ? 'none' : infestation
  const selectedDiscount = promo ? 'none' : discount
  const extra = (sameDay ? 40 : 0) + (cleanup ? 40 : 0) + (selectedInfestation === 'standard' ? 75 : selectedInfestation === 'severe' ? 125 : 0)
  const rate = selectedDiscount === 'repeat' ? 0.1 : selectedDiscount === 'community' ? 0.05 : 0
  const min = promo ? 50 : Math.round((tier.min + extra) * (1 - rate) * 100) / 100
  const max = promo ? 50 : Math.round((tier.max + extra) * (1 - rate) * 100) / 100
  const { error: insertError } = await supabase.from('bookings').insert({
    customer_id: user.id,
    service_type: 'Junk removal',
    scheduled_date: date,
    time_slot: slot,
    zip_code: zip,
    address,
    estimated_volume: promo ? '$50 curbside pickup (one item)' : tier.label,
    addons: { promo, sameDay, cleanup, infestation: selectedInfestation, discount: selectedDiscount },
    estimated_min_price: min,
    estimated_max_price: max,
  })
  if (insertError) return fail('Your request could not be submitted. Please try again or call us.')
  revalidatePath('/dashboard')
  revalidatePath('/admin')
  return { success: true, message: 'Your pickup request was submitted. Deon will confirm the date, service area, and final price with you. Your time is not reserved yet.' }
}
