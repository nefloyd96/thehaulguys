import type { Metadata } from 'next'
import { AuthForm } from '@/components/account/auth-form'

export const metadata: Metadata = { title: 'Sign in', robots: { index: false, follow: false } }

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; confirmed?: string; error?: string }> }) {
  const { next, confirmed, error } = await searchParams
  const destination = next?.startsWith('/') && !next.startsWith('//') && !next.includes('\\') ? next : '/dashboard'
  const confirmation = confirmed === '1' ? 'success' : error === 'confirmation' ? 'error' : undefined
  return <section className="bg-surface px-4 py-16"><div className="mx-auto max-w-lg"><AuthForm next={destination} confirmation={confirmation} /></div></section>
}
