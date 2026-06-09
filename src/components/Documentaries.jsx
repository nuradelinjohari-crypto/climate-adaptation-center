import { useRef } from 'react'
import { SectionHead } from './Cartographies'

const FILMS = [
  { id: '01', title: 'The Liquid Frontier', dur: '64 min', year: '2034',
    blurb: 'How insurance capital quietly redrew the coastline before the sea did.',
    hue: '160 90% 8%' },
  { id: '02', title: 'Extraction Theology', dur: '88 min', year: '2033',
    blurb: 'Lithium, faith, and the new gods of the green transition.',
    hue: '24 90% 8%' },
  { id: '03', title: 'Soft Apocalypse, Inc.', dur: '52 min', year: '2035',
    blurb: 'The booming market in selling you the end of the world.',
    hue: '188 80% 8%' },
  { id: '04', title: 'A History of the Future', dur: '71 min', year: '2032',
    blurb: 'Five forecasts that became infrastructure, and who profited.',
    hue: '280 60% 9%' },
]

export default function Documentaries() {
  return (
    <section className="section docs" id="documentaries">
      <div className="wrap">
        <SectionHead index="02" kicker="Investigative documentaries"
          title={<>Field reports from <span className="serif-it">the machinery of the world.</span></>} />

        <div className="docs__grid">
          {FILMS.map((f, i) => <FilmCard key={f.id} film={f} delay={i * 90} />)}
        </div>
      </div>
    </section>
  )
}

function FilmCard({ film, delay }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${py * -6}deg`)
    el.style.setProperty('--ry', `${px * 8}deg`)
    el.style.setProperty('--mx', `${(px + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(py + 0.5) * 100}%`)
  }
  const reset = () => {
    const el = ref.current
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }
  return (
    <article ref={ref} className="film reveal" data-delay={delay}
      style={{ '--hue': film.hue }} onMouseMove={onMove} onMouseLeave={reset} data-hot>
      <div className="film__inner">
        <div className="film__poster">
          <div className="film__noise" />
          <span className="film__id meta">DOC—{film.id}</span>
          <span className="film__play">▶</span>
        </div>
        <div className="film__meta">
          <div className="film__row">
            <h3 className="film__title display-m">{film.title}</h3>
            <span className="meta film__dur">{film.dur}</span>
          </div>
          <p className="film__blurb">{film.blurb}</p>
          <div className="film__foot meta">
            <span>{film.year}</span><span className="film__watch">Watch trailer ↗</span>
          </div>
        </div>
      </div>
    </article>
  )
}
