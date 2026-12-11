import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { PickupRequest } from '@/components/account/pickup-request'
import { VOLUME_TIERS } from '@/lib/site'

export const metadata: Metadata = { title: 'Request a pickup', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function BookPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams
  const value = (key: string) => typeof params[key] === 'string' ? params[key] as string : ''
  const tier = VOLUME_TIERS.find((item) => item.id === value('tier')) ?? VOLUME_TIERS[0]
  const promo = value('promo') === 'true'
  const sameDay = value('sameDay') === 'true'
  const cleanup = value('cleanup') === 'true'
  const infestation = ['standard', 'severe'].includes(value('infestation')) ? value('infestation') : 'none'
  const discount = ['repeat', 'community'].includes(value('discount')) ? value('discount') : 'none'
  const query = new URLSearchParams({ tier: tier.id, promo: String(promo), sameDay: String(sameDay), cleanup: String(cleanup), infestation, discount })
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) redirect(`/auth/login?next=${encodeURIComponent(`/book?${query}`)}`)
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  const { data: blocks, error: blocksError } = await supabase.from('availability_blocks').select('blocked_date,time_slot').gte('blocked_date', today).order('blocked_date', { ascending: true })
  return <PickupRequest tier={tier} promo={promo} sameDay={sameDay} cleanup={cleanup} infestation={infestation} discount={discount} blocks={blocks ?? []} blocksError={!!blocksError} />
}
