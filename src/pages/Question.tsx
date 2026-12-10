import { useNavigate, useParams } from 'react-router-dom'
import prompts from '../data/prompts.json'
import { useDraft } from '../useDraft'

export default function Question() {
  const nav = useNavigate()
  const n = Math.min(Math.max(Number(useParams().n) || 1, 1), prompts.questions.length)
  const [d, set] = useDraft()
  const q = prompts.questions[n - 1]
  const total = prompts.questions.length
  const go = (m: number) => nav(m < 1 ? '/setup' : m > total ? '/write' : `/question/${m}`)
  return (
    <section className="center">
      <p className="progress">{n} / {total}</p>
      <h2 className="q">{q.text}</h2>
      <textarea
        rows={3}
        placeholder="1〜2行でOK。書きたくなければスキップできます。"
        value={d.answers[q.id] ?? ''}
        onChange={(e) => set({ answers: { ...d.answers, [q.id]: e.target.value } })}
      />
      <div className="row">
        <button className="btn" onClick={() => go(n - 1)}>戻る</button>
        <button className="btn" onClick={() => go(n + 1)}>スキップ</button>
        <button className="btn primary" onClick={() => go(n + 1)}>次へ</button>
      </div>
    </section>
  )
}
