import { Link, useParams } from 'react-router-dom'
import { findWork, timeLabel } from '../storage'

export default function Read() {
  const { id } = useParams()
  const w = id ? findWork(id) : undefined
  const visible = w && (w.isSeed || (w.isPublic && w.isApproved))
  if (!w || !visible) return <p>作品が見つかりません。<Link to="/read">一覧へ</Link></p>
  return (
    <article className="novel">
      <h2>{w.title}</h2>
      <p className="meta">
        視点：{w.pov}／{timeLabel[w.timeAfter] ?? w.timeAfter}／舞台：{w.place}
      </p>
      <div className="body">{w.body}</div>
      <div className="row">
        <Link className="btn" to="/read">一覧へ</Link>
        <Link className="btn primary" to="/setup">自分も書いてみる</Link>
      </div>
    </article>
  )
}
