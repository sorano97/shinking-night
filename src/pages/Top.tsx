import { Link } from 'react-router-dom'

export default function Top() {
  return (
    <section className="center">
      <h1 className="title">死ンキングNight</h1>
      <p className="catch">後悔を、思い出にする。</p>
      <p className="lead">
        遺小説とは、自分がいなくなった後の世界を、第三者の視点で描く小説です。
        <br />
        遺書と小説を掛け合わせた形式で、フィクションにすることで、少し距離を置きながら大切な人や自分自身と向き合えます。
        <br />
        読む → 書く → 持ち帰る。15分ほどの体験です。
      </p>
      <ul className="notice">
        <li>書きたくないことは書かなくて大丈夫です</li>
        <li>いつでも途中でやめられます（書きかけは自動で保存されます）</li>
      </ul>
      <div className="row">
        <Link className="btn" to="/read">遺小説を読む</Link>
        <Link className="btn primary" to="/setup">書きはじめる</Link>
      </div>
    </section>
  )
}
