import { useNavigate } from 'react-router-dom'
import prompts from '../data/prompts.json'
import { useDraft } from '../useDraft'

function Choice({
  title, options, value, onPick, freeLabel,
}: {
  title: string
  options: { key: string; label: string }[]
  value: string
  onPick: (label: string, key: string) => void
  freeLabel: boolean
}) {
  const isFree = value !== '' && !options.some((o) => o.label === value)
  return (
    <fieldset>
      <legend>{title}</legend>
      <div className="choices">
        {options.map((o) => (
          <button key={o.key} className={'chip' + (value === o.label ? ' on' : '')} onClick={() => onPick(o.label, o.key)}>
            {o.label}
          </button>
        ))}
        {freeLabel && (
          <input
            className={'free' + (isFree ? ' on' : '')}
            placeholder="自由入力"
            value={isFree ? value : ''}
            onChange={(e) => onPick(e.target.value, 'free')}
          />
        )}
      </div>
    </fieldset>
  )
}

export default function Setup() {
  const nav = useNavigate()
  const [d, set] = useDraft()
  const ok = d.pov && d.timeAfter && d.place
  return (
    <section>
      <h2>物語の枠組みを選ぶ</h2>
      <p className="meta">「いなくなる」理由は書かなくて大丈夫です。死別に限らず、卒業や引っ越しなどでも構いません。</p>
      <Choice title="誰の視点で描きますか" options={prompts.pov} value={d.pov} freeLabel
        onPick={(label, key) => set({ pov: label, povKey: key })} />
      <Choice title="いなくなってから、どのくらい経ちましたか" options={prompts.timeAfter} value={prompts.timeAfter.find((o) => o.key === d.timeAfter)?.label ?? ''} freeLabel={false}
        onPick={(label) => set({ timeAfter: prompts.timeAfter.find((o) => o.label === label)!.key })} />
      <Choice title="舞台はどこですか" options={prompts.place} value={d.place} freeLabel
        onPick={(label) => set({ place: label })} />
      <div className="row">
        <button className="btn primary" disabled={!ok} onClick={() => nav('/question/1')}>次へ</button>
      </div>
    </section>
  )
}
