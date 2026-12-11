import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { SignOut } from '@/components/account/sign-out'
import { BookingDecision } from '@/components/account/booking-decision'
import { formatRange } from '@/lib/site'

export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user || !user.email_confirmed_at) redirect('/')
  const { data: isAdmin, error: adminError } = await supabase.rpc('is_admin')
  if (adminError || isAdmin !== true) redirect('/')
  const [bookings, blocks, invoices] = await Promise.all([
    supabase.from('bookings').select('id,customer_id,service_type,scheduled_date,time_slot,address,zip_code,estimated_volume,estimated_min_price,estimated_max_price,status,admin_notes,created_at').order('created_at', { ascending: false }),
    supabase.from('availability_blocks').select('id,blocked_date,time_slot,reason').order('blocked_date', { ascending: true }),
    supabase.from('invoices').select('id,booking_id,final_amount,status,created_at').order('created_at', { ascending: false }),
  ])
  const customerIds = [...new Set((bookings.data ?? []).map((booking) => booking.customer_id))]
  const customers = customerIds.length ? await supabase.from('profiles').select('id,email,full_name,phone').in('id', customerIds) : { data: [], error: null }
  const customersById = new Map((customers.data ?? []).map((customer) => [customer.id, customer]))
  return <section className="bg-surface px-4 py-12 md:py-16"><div className="mx-auto flex max-w-6xl flex-col gap-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div className="flex flex-col gap-2"><p className="text-sm font-bold uppercase tracking-widest text-brand">TheHaulGuys</p><h1 className="text-4xl font-black text-navy">Admin dashboard</h1><p className="text-muted-foreground">Bookings, availability and invoices at a glance.</p></div><SignOut /></div>
    <div className="rounded-xl border border-border bg-accent p-4 text-sm text-accent-foreground">Review pending pickup requests below. Verify estimates and contact customers before approving or denying; notifications are not sent automatically. Availability editing and invoicing are not active.</div>
    <section className="rounded-2xl border border-border bg-card p-6 sm:p-8"><h2 className="text-2xl font-extrabold text-navy">Booking requests</h2>{bookings.error ? <p role="alert" className="mt-5 text-destructive">Bookings could not be loaded. Check database access and try again.</p> : !bookings.data?.length ? <p className="mt-5 text-muted-foreground">No booking requests yet.</p> : <ul className="mt-5 flex flex-col gap-3">{bookings.data.map((booking) => { const customer = customersById.get(booking.customer_id); return <li key={booking.id} className="rounded-xl border border-border p-4"><div className="flex flex-wrap justify-between gap-2"><h3 className="font-bold text-navy">{booking.service_type}</h3><span className="rounded-full bg-accent px-3 py-1 text-sm font-semibold capitalize text-accent-foreground">{booking.status}</span></div><p className="mt-2 text-sm text-muted-foreground">{booking.scheduled_date} · {booking.time_slot} · {booking.address}, {booking.zip_code}</p><p className="mt-1 text-sm">{booking.estimated_volume} · Requested estimate {formatRange(Number(booking.estimated_min_price), Number(booking.estimated_max_price))}</p><p className="mt-1 text-sm">{customer ? [customer.full_name, customer.email, customer.phone].filter(Boolean).join(' · ') : 'Customer contact details unavailable'}</p>{booking.admin_notes && <p className="mt-1 text-sm">Notes: {booking.admin_notes}</p>}{booking.status === 'pending' && <BookingDecision bookingId={booking.id} />}</li> })}</ul>}</section>
    <section className="rounded-2xl border border-border bg-card p-6 sm:p-8"><h2 className="text-2xl font-extrabold text-navy">Availability blocks</h2>{blocks.error ? <p role="alert" className="mt-5 text-destructive">Availability could not be loaded.</p> : !blocks.data?.length ? <p className="mt-5 text-muted-foreground">No blocked dates to show.</p> : <ul className="mt-5 flex flex-col gap-3">{blocks.data.map((block) => <li key={block.id} className="rounded-xl border border-border p-4"><span className="font-bold">{block.blocked_date}</span> · <span className="capitalize">{block.time_slot.replace('_', ' ')}</span>{block.reason && <span className="text-muted-foreground"> · {block.reason}</span>}</li>)}</ul>}</section>
    <section className="rounded-2xl border border-border bg-card p-6 sm:p-8"><h2 className="text-2xl font-extrabold text-navy">Invoices</h2>{invoices.error ? <p role="alert" className="mt-5 text-destructive">Invoices could not be loaded.</p> : !invoices.data?.length ? <p className="mt-5 text-muted-foreground">No invoices to show.</p> : <ul className="mt-5 flex flex-col gap-3">{invoices.data.map((invoice) => <li key={invoice.id} className="flex justify-between gap-4 rounded-xl border border-border p-4"><span className="font-bold">{formatRange(Number(invoice.final_amount), Number(invoice.final_amount))}</span><span className="capitalize text-muted-foreground">{invoice.status}</span></li>)}</ul>}</section>
  </div></section>
}
