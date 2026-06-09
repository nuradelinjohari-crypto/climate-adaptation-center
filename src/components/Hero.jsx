import { useEffect, useRef } from 'react'
import FieldCanvas from './FieldCanvas'

export default function Hero() {
  const root = useRef(null)

  // parallax + scroll fade for the hero contents
  useEffect(() => {
    const el = root.current
    const onScroll = () => {
      const y = window.scrollY
      el.style.setProperty('--y', `${y * 0.25}px`)
      el.style.setProperty('--fade', String(Math.max(0, 1 - y / 620)))
    }
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="hero" id="top" ref={root}>
      <FieldCanvas />
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__top wrap">
        <span className="meta">N 51.5074° / W 0.1278° — fieldstation 01</span>
        <span className="meta">Est. 2031 · planetary tense: future-perfect</span>
      </div>

      <div className="hero__center wrap">
        <div className="hero__eyebrow">
          <span className="tag"><span className="dot" /> Live · speculative research</span>
        </div>

        <h1 className="hero__title display-xl">
          <span className="line"><span>CENTER FOR</span></span>
          <span className="line"><span>CLIMATE</span></span>
          <span className="line line--alt"><span>ADAPTATION<em className="serif-it">°</em></span></span>
        </h1>

        <div className="hero__sub">
          <p>
            A speculative research institute <span className="serif-it">mapping the futures</span> of a
            planet in flux — where ecology, capital and the synthetic body converge.
          </p>
          <div className="hero__cta">
            <a href="#cartographies" className="btn magnetic" data-strength="0.3">Begin descent ↓</a>
            <a href="#research" className="hero__ghost">Read the field notes</a>
          </div>
        </div>
      </div>

      <div className="hero__ticker">
        <Ticker />
      </div>
    </header>
  )
}

function Ticker() {
  const items = [
    'SEA-LEVEL +0.84M', 'PERMAFROST INDEX 0.42', 'BIOMASS DRIFT ↗', 'CARBON DEBT 1.9TT',
    'ALBEDO ANOMALY', 'MIGRATORY CORRIDORS REROUTED', 'SYNTHETIC SOIL v4', 'GRID ENTROPY 0.07',
  ]
  const row = [...items, ...items]
  return (
    <div className="ticker">
      <div className="ticker__track">
        {row.map((t, i) => (
          <span key={i} className="ticker__item meta">
            <i className="ticker__dot" />{t}
          </span>
        ))}
      </div>
    </div>
  )
}
