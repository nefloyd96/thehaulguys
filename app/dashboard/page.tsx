import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { SignOut } from '@/components/account/sign-out'
import { formatRange } from '@/lib/site'

export const metadata: Metadata = { title: 'My account', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

function paymentLink(value: unknown) {
  if (typeof value !== 'string') return null
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && ['invoice.stripe.com', 'pay.stripe.com'].includes(url.hostname) ? url.toString() : null
  } catch { return null }
}

export default async function Dashboard() {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) redirect('/auth/login?next=%2Fdashboard')
  const [bookings, invoices, adminAccess] = await Promise.all([
    supabase.from('bookings').select('id,service_type,scheduled_date,time_slot,address,estimated_min_price,estimated_max_price,status').eq('customer_id', user.id).order('scheduled_date', { ascending: false }),
    supabase.from('invoices').select('id,booking_id,final_amount,status,stripe_hosted_url,created_at').eq('customer_id', user.id).order('created_at', { ascending: false }),
    supabase.rpc('is_admin'),
  ])
  return <section className="bg-surface px-4 py-12 md:py-16"><div className="mx-auto flex max-w-5xl flex-col gap-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div className="flex flex-col gap-2"><p className="text-sm font-bold uppercase tracking-widest text-brand">Customer portal</p><h1 className="text-4xl font-black text-navy">My account</h1><p className="text-muted-foreground">Signed in as {user.email}</p></div><div className="flex flex-wrap items-center gap-4">{user.email_confirmed_at && !adminAccess.error && adminAccess.data === true && <Link href="/admin" className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground">Admin dashboard</Link>}<SignOut /></div></div>
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8"><div className="flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-2xl font-extrabold text-navy">Your bookings</h2><p className="mt-1 text-sm text-muted-foreground">See the status and details of your requests.</p></div><Link href="/pricing#estimator" className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground">Get an estimate</Link></div>
      {bookings.error ? <p role="alert" className="mt-6 text-destructive">Bookings could not be loaded. Please try again later.</p> : !bookings.data?.length ? <p className="mt-6 rounded-lg bg-surface p-5 text-muted-foreground">No bookings to show yet.</p> : <ul className="mt-6 flex flex-col gap-3">{bookings.data.map((booking) => <li key={booking.id} className="rounded-xl border border-border p-4"><div className="flex flex-wrap justify-between gap-2"><h3 className="font-bold text-navy">{booking.service_type}</h3><span className="rounded-full bg-accent px-3 py-1 text-sm font-semibold capitalize text-accent-foreground">{booking.status}</span></div><p className="mt-2 text-sm text-muted-foreground">{booking.scheduled_date} · {booking.time_slot} · {booking.address}</p><p className="mt-1 text-sm font-semibold">Estimated {formatRange(Number(booking.estimated_min_price), Number(booking.estimated_max_price))}</p></li>)}</ul>}
    </div>
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8"><h2 className="text-2xl font-extrabold text-navy">Invoices</h2><p className="mt-1 text-sm text-muted-foreground">Pay securely when your final invoice is ready.</p>{invoices.error ? <p role="alert" className="mt-6 text-destructive">Invoices could not be loaded. Please try again later.</p> : !invoices.data?.length ? <p className="mt-6 rounded-lg bg-surface p-5 text-muted-foreground">No invoices to show yet.</p> : <ul className="mt-6 flex flex-col gap-3">{invoices.data.map((invoice) => { const link = paymentLink(invoice.stripe_hosted_url); return <li key={invoice.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border p-4"><div><p className="font-bold text-navy">{formatRange(Number(invoice.final_amount), Number(invoice.final_amount))}</p><p className="text-sm capitalize text-muted-foreground">{invoice.status}</p></div>{invoice.status === 'sent' && link && <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground">Pay invoice</a>}</li> })}</ul>}</div>
  </div></section>
}
