import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import prompts from '../data/prompts.json'
import { clearDraft, loadUserWorks, saveUserWorks, timeLabel } from '../storage'
import { useDraft } from '../useDraft'
import { Work } from '../types'

const MIN = 100

export default function Write() {
  const nav = useNavigate()
  const [d, set] = useDraft()
  const [hint, setHint] = useState('')
  const count = d.body.replace(/\s/g, '').length
  const answered = prompts.questions.filter((q) => d.answers[q.id]?.trim())

  const showHint = () => {
    const list = (prompts.hints as Record<string, string[]>)[d.povKey] ?? prompts.hints.free
    setHint(list[Math.floor(Math.random() * list.length)])
  }

  const finish = () => {
    const work: Work = {
      id: crypto.randomUUID(),
      title: d.title.trim() || '無題の遺小説',
      pov: d.pov,
      timeAfter: d.timeAfter,
      place: d.place,
      answers: prompts.questions.map((q) => ({ questionId: q.id, text: d.answers[q.id] ?? '' })),
      body: d.body,
      actionNote: '',
      isPublic: false,
      isApproved: false,
      isSeed: false,
      createdAt: new Date().toISOString(),
    }
    saveUserWorks([...loadUserWorks(), work])
    clearDraft()
    nav(`/done/${work.id}`)
  }

  return (
    <section className="write">
      <aside className="memo">
        <h3>設定</h3>
        <p>{d.pov}の視点／{timeLabel[d.timeAfter]}／{d.place}</p>
        <h3>答えのメモ</h3>
        {answered.length === 0 && <p className="meta">（答えはありません）</p>}
        {answered.map((q) => (
          <div key={q.id} className="memoItem">
            <p className="meta">{q.text}</p>
            <p>{d.answers[q.id]}</p>
          </div>
        ))}
      </aside>
      <div className="editor">
        <input className="titleInput" placeholder="タイトル（未入力なら「無題の遺小説」）" value={d.title}
          onChange={(e) => set({ title: e.target.value })} />
        <textarea className="bodyInput" rows={14} placeholder="ここに物語を書いてください" value={d.body}
          onChange={(e) => set({ body: e.target.value })} />
        <div className="row spread">
          <span className="meta">{count}字（{MIN}字から完成できます）</span>
          <button className="btn" onClick={showHint}>書き出しのヒント</button>
        </div>
        {hint && <p className="hint">例：{hint}</p>}
        <div className="row">
          <button className="btn primary" disabled={count < MIN} onClick={finish}>完成する</button>
        </div>
      </div>
    </section>
  )
}
