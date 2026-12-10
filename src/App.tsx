import { Link, Route, Routes } from 'react-router-dom'
import Top from './pages/Top'
import List from './pages/List'
import Read from './pages/Read'
import Setup from './pages/Setup'
import Question from './pages/Question'
import Write from './pages/Write'
import Done from './pages/Done'
import Takeaway from './pages/Takeaway'
import Admin from './pages/Admin'

export default function App() {
  return (
    <>
      <header className="bar">
        <Link to="/" className="home">← 最初に戻る</Link>
        <span className="brand">死ンキングNight</span>
      </header>
      <main className="page">
        <Routes>
          <Route path="/" element={<Top />} />
          <Route path="/read" element={<List />} />
          <Route path="/read/:id" element={<Read />} />
          <Route path="/setup" element={<Setup />} />
          <Route path="/question/:n" element={<Question />} />
          <Route path="/write" element={<Write />} />
          <Route path="/done/:id" element={<Done />} />
          <Route path="/takeaway/:id" element={<Takeaway />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Top />} />
        </Routes>
      </main>
    </>
  )
}
