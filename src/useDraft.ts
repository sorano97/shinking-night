import { useCallback, useState } from 'react'
import { loadDraft, saveDraft } from './storage'
import { Draft } from './types'

/** 書きかけを変更のたびに localStorage へ自動保存する */
export function useDraft() {
  const [draft, setDraftState] = useState<Draft>(loadDraft)
  const update = useCallback((patch: Partial<Draft>) => {
    setDraftState((prev) => {
      const next = { ...prev, ...patch }
      saveDraft(next)
      return next
    })
  }, [])
  return [draft, update] as const
}
