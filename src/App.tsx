import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Bundle } from './pages/Bundle'
import { Compare } from './pages/Compare'
import { Home } from './pages/Home'
import { Playground } from './pages/Playground'
import { Wizard } from './pages/Wizard'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/bundle" element={<Bundle />} />
        <Route path="/wizard" element={<Wizard />} />
      </Route>
    </Routes>
  )
}
