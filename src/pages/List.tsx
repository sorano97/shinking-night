import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Work } from '../types'
import { loadVisibleWorks, timeLabel } from '../storage'

export default function List() {
  const [works, setWorks] = useState<Work[]>([])
  useEffect(() => { loadVisibleWorks().then(setWorks) }, [])
  return (
    <section>
      <h2>遺小説を読む</h2>
      <div className="cards">
        {works.map((w) => (
          <Link key={w.id} to={`/read/${w.id}`} className="card">
            <h3>{w.title}</h3>
            <p className="meta">
              {w.pov}・{timeLabel[w.timeAfter] ?? w.timeAfter}
            </p>
            <p>{w.body.replace(/\s+/g, '').slice(0, 40)}…</p>
          </Link>
        ))}
      </div>
      <div className="row">
        <Link className="btn primary" to="/setup">自分も書いてみる</Link>
      </div>
    </section>
  )
}
