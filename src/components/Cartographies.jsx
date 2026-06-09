import { useState } from 'react'

const SITES = [
  { id: '01', x: 22, y: 34, name: 'Drowned Coast Atlas', tag: 'Bathymetric speculation', cx: '14.22°N' },
  { id: '02', x: 58, y: 26, name: 'Migration Corridors 2071', tag: 'Movement cartography', cx: '41.90°N' },
  { id: '03', x: 74, y: 58, name: 'Synthetic Soil Survey', tag: 'Terraforming index', cx: '08.31°S' },
  { id: '04', x: 40, y: 66, name: 'Capital Heat Map', tag: 'Extraction flows', cx: '23.55°S' },
  { id: '05', x: 86, y: 40, name: 'Cyborg Wetlands', tag: 'Hybrid ecology', cx: '52.37°N' },
]

export default function Cartographies() {
  const [active, setActive] = useState(SITES[1])

  return (
    <section className="section carto" id="cartographies">
      <div className="wrap">
        <SectionHead index="01" kicker="Speculative cartographies"
          title={<>Maps of worlds<br /><span className="serif-it">that do not exist yet.</span></>} />

        <div className="carto__body">
          <figure className="carto__map reveal" data-hot>
            <svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice" className="carto__svg">
              {/* animated topographic rings */}
              {[...Array(9)].map((_, i) => (
                <ellipse key={i} cx="50" cy="40" rx={8 + i * 6} ry={5 + i * 4.2}
                  className="carto__ring" style={{ animationDelay: `${i * 0.4}s` }} />
              ))}
              {/* graticule */}
              {[...Array(11)].map((_, i) => (
                <line key={'v' + i} x1={i * 10} y1="0" x2={i * 10} y2="80" className="carto__grat" />
              ))}
              {[...Array(9)].map((_, i) => (
                <line key={'h' + i} x1="0" y1={i * 10} x2="100" y2={i * 10} className="carto__grat" />
              ))}
              {/* connective lines */}
              {SITES.map((s) => (
                <line key={'c' + s.id} x1="50" y1="40" x2={s.x} y2={s.y}
                  className={`carto__link ${active.id === s.id ? 'on' : ''}`} />
              ))}
              {/* sites */}
              {SITES.map((s) => (
                <g key={s.id} className={`carto__site ${active.id === s.id ? 'on' : ''}`}
                  transform={`translate(${s.x} ${s.y})`}
                  onMouseEnter={() => setActive(s)}>
                  <circle r="3.4" className="carto__halo" />
                  <circle r="1.1" className="carto__node" />
                  <text x="3" y="-2.2" className="carto__id">{s.id}</text>
                </g>
              ))}
            </svg>
            <figcaption className="carto__caption meta">
              fig.{active.id} — live render · WGS-84 / speculative datum
            </figcaption>
          </figure>

          <aside className="carto__list reveal" data-delay="120">
            {SITES.map((s) => (
              <button key={s.id}
                className={`carto__row ${active.id === s.id ? 'on' : ''}`}
                onMouseEnter={() => setActive(s)}>
                <span className="carto__row-id meta">{s.id}</span>
                <span className="carto__row-main">
                  <span className="carto__row-name">{s.name}</span>
                  <span className="carto__row-tag meta">{s.tag}</span>
                </span>
                <span className="carto__row-cx meta">{s.cx}</span>
              </button>
            ))}
            <p className="carto__note serif-it">
              Each cartography is a wager — a drawn argument about where the
              world is being pushed, and who is doing the pushing.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export function SectionHead({ index, kicker, title }) {
  return (
    <div className="sec-head reveal">
      <div className="sec-head__top">
        <span className="meta">[ {index} ]</span>
        <span className="eyebrow">{kicker}</span>
        <span className="sec-head__rule" />
      </div>
      <h2 className="display-l sec-head__title">{title}</h2>
    </div>
  )
}
