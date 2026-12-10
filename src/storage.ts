import seed from './data/seed.json'
import { fetchApproved, sb } from './remote'
import { Draft, emptyDraft, Work } from './types'

const WORKS_KEY = 'shinking:works'
const DRAFT_KEY = 'shinking:draft'

export const timeLabel: Record<string, string> = { '1w': '1週間後', '1y': '1年後', '10y': '10年後' }

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export const loadUserWorks = (): Work[] => read<Work[]>(WORKS_KEY, [])
export const saveUserWorks = (w: Work[]) => localStorage.setItem(WORKS_KEY, JSON.stringify(w))

export const loadAllWorks = (): Work[] => [...(seed as Work[]), ...loadUserWorks()]

/** 公開一覧: 見本 + （Supabase接続時）承認済みの公開作品。未接続時は端末内の承認済み作品 */
export async function loadVisibleWorks(): Promise<Work[]> {
  const base = seed as Work[]
  const others = sb ? await fetchApproved() : loadUserWorks().filter((w) => w.isPublic && w.isApproved)
  return [...base, ...others].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export const findWork = (id: string) => loadAllWorks().find((w) => w.id === id)

export function updateUserWork(id: string, patch: Partial<Work>) {
  saveUserWorks(loadUserWorks().map((w) => (w.id === id ? { ...w, ...patch } : w)))
}

export const loadDraft = (): Draft => ({ ...emptyDraft, ...read<Partial<Draft>>(DRAFT_KEY, {}) })
export const saveDraft = (d: Draft) => localStorage.setItem(DRAFT_KEY, JSON.stringify(d))
export const clearDraft = () => localStorage.removeItem(DRAFT_KEY)
