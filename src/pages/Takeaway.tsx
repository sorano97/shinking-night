import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toPng } from 'html-to-image'
import { submitWork, withdrawWork } from '../remote'
import { findWork, timeLabel, updateUserWork } from '../storage'

export default function Takeaway() {
  const { id = '' } = useParams()
  const w0 = findWork(id)
  const [isPublic, setPublic] = useState(w0?.isPublic ?? false)
  const [msg, setMsg] = useState('')
  const card = useRef<HTMLDivElement>(null)
  if (!w0) return <p>作品が見つかりません。<Link to="/">最初へ</Link></p>
  const w = w0
  const text = `${w.title}\n\n${w.body}\n\n── ${w.actionNote || '（未記入）'}\n\n${w.pov}・${timeLabel[w.timeAfter]}・${w.place}`

  const savePng = async () => {
    if (!card.current) return
    const url = await toPng(card.current, { pixelRatio: 2, backgroundColor: '#fbf8f1' })
    const a = document.createElement('a')
    a.href = url
    a.download = `${w.title}.png`
    a.click()
  }
  const copy = async () => {
    await navigator.clipboard.writeText(text)
    setMsg('コピーしました')
  }
  const toggle = async (v: boolean) => {
    setPublic(v)
    updateUserWork(id, { isPublic: v })
    try {
      if (v) await submitWork(w)
      else await withdrawWork(id)
    } catch {
      setMsg('通信に失敗しました。もう一度スイッチを切り替えてください')
    }
  }

  return (
    <section>
      <h2>持ち帰る</h2>
      <div className="card paper" ref={card}>
        <h3>{w.title}</h3>
        <div className="body">{w.body}</div>
        <p className="last">{w.actionNote}</p>
        <p className="meta">死ンキングNight／遺小説</p>
      </div>
      <div className="row">
        <button className="btn primary" onClick={savePng}>画像で保存（PNG）</button>
        <button className="btn" onClick={copy}>テキストをコピー</button>
        {msg && <span className="meta">{msg}</span>}
      </div>
      <label className="switch">
        <input type="checkbox" checked={isPublic} onChange={(e) => toggle(e.target.checked)} />
        この遺小説を「読む」に公開する（スタッフの確認後に表示されます。最後の一行は公開されません）
      </label>
      <p className="meta">初期値は非公開です。</p>
      <div className="row"><Link className="btn" to="/">最初に戻る</Link></div>
    </section>
  )
}
