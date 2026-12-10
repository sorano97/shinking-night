import { useState } from 'react'
import { loadUserWorks, saveUserWorks, updateUserWork } from '../storage'

// 簡易パスコード（本格的な認証ではありません）。本番では変更してください。
const PASSCODE = 'c7staff'

export default function Admin() {
  const [ok, setOk] = useState(false)
  const [pw, setPw] = useState('')
  const [, tick] = useState(0)
  if (!ok)
    return (
      <section className="center">
        <h2>スタッフ確認</h2>
        <input type="password" placeholder="パスコード" value={pw} onChange={(e) => setPw(e.target.value)} />
        <div className="row"><button className="btn" onClick={() => pw === PASSCODE && setOk(true)}>入る</button></div>
      </section>
    )
  const pending = loadUserWorks().filter((w) => w.isPublic && !w.isApproved)
  const act = (id: string, approve: boolean) => {
    if (approve) updateUserWork(id, { isApproved: true })
    else saveUserWorks(loadUserWorks().map((w) => (w.id === id ? { ...w, isPublic: false } : w)))
    tick((n) => n + 1)
  }
  return (
    <section>
      <h2>未確認の公開希望作品（{pending.length}）</h2>
      {pending.map((w) => (
        <article key={w.id} className="card">
          <h3>{w.title}</h3>
          <div className="body small">{w.body}</div>
          <div className="row">
            <button className="btn primary" onClick={() => act(w.id, true)}>表示する</button>
            <button className="btn" onClick={() => act(w.id, false)}>表示しない</button>
          </div>
        </article>
      ))}
    </section>
  )
}
