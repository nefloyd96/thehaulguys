import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code')
  const next = request.nextUrl.searchParams.get('next')
  const destination = next?.startsWith('/') && !next.startsWith('//') && !next.includes('\\') ? next : '/dashboard'
  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      const params = new URLSearchParams({ confirmed: '1', next: destination })
      return new NextResponse(null, { status: 303, headers: { Location: `/auth/login?${params}` } })
    }
  }
  return new NextResponse(null, { status: 303, headers: { Location: '/auth/login?error=confirmation' } })
}
