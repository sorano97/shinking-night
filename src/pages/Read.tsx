import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Work } from '../types'
import { loadVisibleWorks, timeLabel } from '../storage'

export default function Read() {
  const { id } = useParams()
  const [w, setW] = useState<Work | undefined | null>(undefined)
  useEffect(() => { loadVisibleWorks().then((l) => setW(l.find((x) => x.id === id) ?? null)) }, [id])
  if (w === undefined) return <p className="meta">読み込み中…</p>
  if (!w) return <p>作品が見つかりません。<Link to="/read">一覧へ</Link></p>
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
