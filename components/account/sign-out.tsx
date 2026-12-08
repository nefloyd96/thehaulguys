'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export function SignOut() {
  const router = useRouter()
  return <button type="button" onClick={async () => { await createClient().auth.signOut(); router.push('/'); router.refresh() }} className="min-h-11 rounded-lg border border-border px-4 text-sm font-bold text-navy hover:bg-surface">Sign out</button>
}
