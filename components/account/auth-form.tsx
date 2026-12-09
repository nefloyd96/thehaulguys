'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export function AuthForm({ next, confirmation }: { next: string; confirmation?: 'success' | 'error' }) {
  const [signup, setSignup] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const router = useRouter()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') || '').trim()
    const password = String(form.get('password') || '')
    const supabase = createClient()
    try {
      if (signup) {
        const callback = process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`
        const { data, error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: callback, data: { full_name: String(form.get('name') || '').trim(), phone: String(form.get('phone') || '').trim() } },
        })
        if (error) {
          setMessage(error.status === 429 ? 'Too many attempts. Please try again later.' : error.message.toLowerCase().includes('password') ? 'Please choose a stronger password.' : 'We could not create your account. Please try again.')
        } else if (data.session) {
          router.push(next)
          router.refresh()
        } else {
          setMessage('Check your email for a confirmation link, then return to sign in.')
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) {
          setMessage(error.message.toLowerCase().includes('email not confirmed') ? 'Please confirm your email before signing in.' : error.status === 429 ? 'Too many attempts. Please try again later.' : 'Unable to sign in. Check your email and password and try again.')
        } else {
          router.push(next)
          router.refresh()
        }
      }
    } catch {
      setMessage('Something went wrong. Please try again later.')
    } finally {
      setBusy(false)
    }
  }

  const inputClass = 'min-h-12 w-full rounded-lg border border-input bg-background px-3 text-foreground'
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold uppercase tracking-widest text-brand">Your account</p>
        <h1 className="text-3xl font-black text-navy">{signup ? 'Create an account' : 'Welcome back'}</h1>
        <p className="text-muted-foreground">{signup ? 'Create an account to keep track of your haul.' : 'Sign in to see your bookings and invoices.'}</p>
      </div>
      {confirmation && <div role="status" className="mt-6 rounded-lg bg-accent p-4 text-sm text-accent-foreground">{confirmation === 'success' ? <>Your email is confirmed. You can sign in below or <a href={next} className="font-bold underline underline-offset-4">continue to your account</a>.</> : 'We could not complete this confirmation link. It may have expired or already been used. If your email is confirmed, you can sign in below.'}</div>}
      <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
        {signup && <><label className="flex flex-col gap-2 text-sm font-bold" htmlFor="name">Full name<input id="name" name="name" required maxLength={120} autoComplete="name" className={inputClass} /></label><label className="flex flex-col gap-2 text-sm font-bold" htmlFor="phone">Phone number<input id="phone" name="phone" required maxLength={30} type="tel" autoComplete="tel" className={inputClass} /></label></>}
        <label className="flex flex-col gap-2 text-sm font-bold" htmlFor="email">Email<input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} /></label>
        <label className="flex flex-col gap-2 text-sm font-bold" htmlFor="password">Password<input id="password" name="password" type="password" required minLength={6} maxLength={128} autoComplete={signup ? 'new-password' : 'current-password'} className={inputClass} /></label>
        {message && <p role="status" className="rounded-lg bg-accent p-3 text-sm text-accent-foreground">{message}</p>}
        <button disabled={busy} className="min-h-12 rounded-lg bg-primary px-5 font-bold text-primary-foreground disabled:opacity-60">{busy ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}</button>
      </form>
      <button type="button" onClick={() => { setSignup(!signup); setMessage('') }} className="mt-5 min-h-11 text-sm font-semibold text-navy underline underline-offset-4">{signup ? 'Already have an account? Sign in' : 'New here? Create an account'}</button>
    </div>
  )
}
