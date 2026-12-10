import { createClient } from '@supabase/supabase-js'
import { Work } from './types'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** 環境変数が無いときは null（= localStorageだけで動く従来モード） */
export const sb = url && key ? createClient(url, key) : null

type Row = { id: string; title: string; pov: string; time_after: string; place: string; body: string; created_at: string; is_approved: boolean }
const toWork = (r: Row): Work => ({
  id: r.id, title: r.title, pov: r.pov, timeAfter: r.time_after, place: r.place, body: r.body,
  answers: [], actionNote: '', isPublic: true, isApproved: r.is_approved, isSeed: false, createdAt: r.created_at,
})

export async function fetchApproved(): Promise<Work[]> {
  if (!sb) return []
  const { data, error } = await sb.from('works').select('*').eq('is_approved', true)
  if (error) { console.error(error); return [] }
  return (data as Row[]).map(toWork)
}

export async function submitWork(w: Work) {
  if (!sb) return
  const { error } = await sb.rpc('submit_work', { p_id: w.id, p_title: w.title, p_pov: w.pov, p_time: w.timeAfter, p_place: w.place, p_body: w.body })
  if (error) throw error
}

export async function withdrawWork(id: string) {
  if (!sb) return
  const { error } = await sb.rpc('withdraw_work', { p_id: id })
  if (error) throw error
}

export async function adminPending(pass: string): Promise<Work[]> {
  if (!sb) return []
  const { data, error } = await sb.rpc('admin_pending', { p_pass: pass })
  if (error) throw error
  return (data as Row[]).map(toWork)
}

export async function adminDecide(pass: string, id: string, approve: boolean) {
  if (!sb) return
  const { error } = await sb.rpc('admin_decide', { p_pass: pass, p_id: id, p_approve: approve })
  if (error) throw error
}
