import { useState } from 'react'
import { adminDecide, adminPending, sb } from '../remote'
import { loadUserWorks, saveUserWorks, updateUserWork } from '../storage'
import { Work } from '../types'

// Supabase接続時はパスコードをサーバー側で検証する（supabase/schema.sql の admin_secret）。
// 未接続（localStorageのみ）時の簡易パスコード。
const LOCAL_PASSCODE = 'c7staff'

export default function Admin() {
  const [ok, setOk] = useState(false)
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [pending, setPending] = useState<Work[]>([])

  const refresh = async (pass = pw) => {
    setPending(sb ? await adminPending(pass) : loadUserWorks().filter((w) => w.isPublic && !w.isApproved))
  }
  const login = async () => {
    try {
      if (!sb && pw !== LOCAL_PASSCODE) throw new Error()
      await refresh()
      setOk(true)
      setErr('')
    } catch {
      setErr('パスコードが違います')
    }
  }
  const act = async (id: string, approve: boolean) => {
    if (sb) await adminDecide(pw, id, approve)
    else if (approve) updateUserWork(id, { isApproved: true })
    else saveUserWorks(loadUserWorks().map((w) => (w.id === id ? { ...w, isPublic: false } : w)))
    await refresh()
  }

  if (!ok)
    return (
      <section className="center">
        <h2>スタッフ確認</h2>
        <input type="password" placeholder="パスコード" value={pw} onChange={(e) => setPw(e.target.value)} />
        <div className="row"><button className="btn" onClick={login}>入る</button></div>
        {err && <p className="meta">{err}</p>}
      </section>
    )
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
