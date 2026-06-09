import { useSmoothScroll, useReveal, useMagnetic } from './lib/useSite'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Cartographies from './components/Cartographies'
import Documentaries from './components/Documentaries'
import Manifesto from './components/Manifesto'
import Research from './components/Research'
import Experiments from './components/Experiments'
import Footer from './components/Footer'
import './components.css'

export default function App() {
  useSmoothScroll()
  useReveal()
  useMagnetic()

  return (
    <>
      <Cursor />
      <div className="grain" />
      <div className="scan" />
      <div className="vignette" />

      <Nav />
      <main>
        <Hero />
        <Cartographies />
        <Documentaries />
        <Manifesto />
        <Research />
        <Experiments />
      </main>
      <Footer />
    </>
  )
}
