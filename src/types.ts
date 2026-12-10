export type Answer = { questionId: string; text: string }

export type Work = {
  id: string
  title: string
  pov: string
  timeAfter: '1w' | '1y' | '10y' | string
  place: string
  answers: Answer[]
  body: string
  actionNote: string // 最後の問いへの一行回答（公開時も非表示）
  isPublic: boolean
  isApproved: boolean
  isSeed: boolean
  createdAt: string
}

export type Draft = {
  pov: string
  povKey: string // 選択肢キー or "free"
  timeAfter: string
  place: string
  answers: Record<string, string>
  title: string
  body: string
}

export const emptyDraft: Draft = {
  pov: '',
  povKey: '',
  timeAfter: '',
  place: '',
  answers: {},
  title: '',
  body: '',
}
