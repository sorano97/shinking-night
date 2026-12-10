import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import prompts from '../data/prompts.json'
import { findWork, timeLabel, updateUserWork } from '../storage'

export default function Done() {
  const { id = '' } = useParams()
  const nav = useNavigate()
  const w = findWork(id)
  const [note, setNote] = useState(w?.actionNote ?? '')
  if (!w) return <p>作品が見つかりません。<Link to="/">最初へ</Link></p>
  return (
    <section>
      <div className="vertical">
        <h2>{w.title}</h2>
        <div className="body">{w.body}</div>
      </div>
      <p className="meta">{w.pov}・{timeLabel[w.timeAfter]}・{w.place}</p>
      <div className="final">
        <h2 className="q">{prompts.finalQuestion}</h2>
        <input className="oneLine" placeholder="一行で" value={note} onChange={(e) => setNote(e.target.value)} />
        <div className="row">
          <button className="btn primary" onClick={() => { updateUserWork(id, { actionNote: note }); nav(`/takeaway/${id}`) }}>
            持ち帰る
          </button>
        </div>
      </div>
    </section>
  )
}
