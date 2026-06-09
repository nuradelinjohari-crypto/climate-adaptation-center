import { useEffect, useState } from 'react'

const LINKS = [
  ['Cartographies', '#cartographies'],
  ['Documentaries', '#documentaries'],
  ['Research', '#research'],
  ['Lab', '#lab'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll(); window.addEventListener('scroll', onScroll)
    const tick = () => {
      const d = new Date()
      setTime(d.toLocaleTimeString('en-GB', { hour12: false, timeZone: 'UTC' }) + ' UTC')
    }
    tick(); const id = setInterval(tick, 1000)
    return () => { window.removeEventListener('scroll', onScroll); clearInterval(id) }
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <a href="#top" className="nav__brand magnetic" data-strength="0.25">
        <span className="nav__mark" aria-hidden="true" />
        <span className="nav__name">CCA<em>°</em></span>
      </a>

      <div className="nav__links">
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} className="nav__link">
            <span>{label}</span>
          </a>
        ))}
      </div>

      <div className="nav__right">
        <span className="meta nav__clock">{time}</span>
        <a href="#contact" className="btn magnetic" data-strength="0.3">Enter ↗</a>
      </div>
    </nav>
  )
}
