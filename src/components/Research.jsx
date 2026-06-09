import { useState } from 'react'
import { SectionHead } from './Cartographies'

const PAPERS = [
  { id: 'CCA-0231', title: 'On the Liquidity of Coastlines', authors: 'R. Basu, J. Okonkwo',
    type: 'Working paper', year: '2035',
    abs: 'A framework for pricing land that does not yet know it is sea. We model the lag between climatic fact and financial acknowledgment.' },
  { id: 'CCA-0227', title: 'The Cyborg as Climate Strategy', authors: 'M. Lindqvist',
    type: 'Essay', year: '2035',
    abs: 'Adaptation has always meant becoming partly machine. We trace prosthetic ecology from the seawall to the synthetic gill.' },
  { id: 'CCA-0219', title: 'Cartographies of Refusal', authors: 'A. Mbeki, T. Sato',
    type: 'Atlas', year: '2034',
    abs: 'Mapping the places capital has decided to abandon — and the communities redrawing them from below.' },
  { id: 'CCA-0205', title: 'Entropy & the Grid', authors: 'L. Fournier',
    type: 'Dataset + paper', year: '2034',
    abs: 'A decade of grid-failure telemetry, reframed as a portrait of priorities rather than physics.' },
  { id: 'CCA-0188', title: 'Future-Perfect: A Grammar', authors: 'CCA Collective',
    type: 'Manifesto', year: '2033',
    abs: 'Why the institute speaks of the future in the tense of things already completed, and what that obligates us to build.' },
]

export default function Research() {
  const [open, setOpen] = useState('CCA-0231')
  return (
    <section className="section research" id="research">
      <div className="wrap">
        <SectionHead index="03" kicker="Research & publications"
          title={<>The archive of <span className="serif-it">what comes next.</span></>} />

        <div className="research__index reveal">
          <div className="research__head meta">
            <span>Ref</span><span>Title</span><span className="hide-sm">Type</span><span>Year</span>
          </div>
          {PAPERS.map((p) => {
            const isOpen = open === p.id
            return (
              <div key={p.id} className={`paper ${isOpen ? 'paper--open' : ''}`}>
                <button className="paper__row" onClick={() => setOpen(isOpen ? '' : p.id)}>
                  <span className="paper__id meta">{p.id}</span>
                  <span className="paper__title">{p.title}</span>
                  <span className="paper__type meta hide-sm">{p.type}</span>
                  <span className="paper__year meta">{p.year}<i className="paper__plus">{isOpen ? '–' : '+'}</i></span>
                </button>
                <div className="paper__panel" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                  <div className="paper__panel-in">
                    <p className="paper__abs serif-it">{p.abs}</p>
                    <div className="paper__byline meta">
                      <span>{p.authors}</span>
                      <a href="#" className="paper__dl">Download PDF ↓</a>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
