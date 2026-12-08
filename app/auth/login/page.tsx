import type { Metadata } from 'next'
import { AuthForm } from '@/components/account/auth-form'

export const metadata: Metadata = { title: 'Sign in', robots: { index: false, follow: false } }

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams
  const destination = next?.startsWith('/') && !next.startsWith('//') && !next.includes('\\') ? next : '/dashboard'
  return <section className="bg-surface px-4 py-16"><div className="mx-auto max-w-lg"><AuthForm next={destination} /></div></section>
}
