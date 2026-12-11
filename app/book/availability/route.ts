import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user || !user.email_confirmed_at) return Response.json({ error: 'Unauthorized' }, { status: 401, headers: { 'Cache-Control': 'no-store' } })
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  const { data, error } = await supabase.from('availability_blocks').select('blocked_date,time_slot').gte('blocked_date', today).order('blocked_date')
  if (error) return Response.json({ error: 'Availability unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  return Response.json(data, { headers: { 'Cache-Control': 'no-store' } })
}
