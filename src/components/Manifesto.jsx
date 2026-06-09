export default function Manifesto() {
  const words = 'ADAPT · DOCUMENT · MAP · REFUSE · REBUILD · ADAPT · DOCUMENT · MAP · REFUSE · REBUILD ·'
  return (
    <section className="section manifesto" id="manifesto">
      <div className="manifesto__marquee" aria-hidden="true">
        <div className="manifesto__track">
          <span>{words}</span><span>{words}</span>
        </div>
      </div>

      <div className="wrap manifesto__body">
        <p className="manifesto__text reveal">
          <span className="meta">[ thesis ]</span>
          We are not in the business of <span className="serif-it">predicting</span> the future.
          We build the instruments, maps and arguments a damaged planet will need to
          <span className="hl"> survive its own economics</span> — and we document, without flinching,
          who profits from the wound.
        </p>
        <div className="manifesto__stats reveal" data-delay="120">
          <Stat n="41" l="active investigations" />
          <Stat n="6.2k" l="datasets liberated" />
          <Stat n="2031" l="year of founding" />
          <Stat n="∞" l="planetary scenarios" />
        </div>
      </div>
    </section>
  )
}
function Stat({ n, l }) {
  return (
    <div className="stat">
      <span className="stat__n display-m">{n}</span>
      <span className="stat__l meta">{l}</span>
    </div>
  )
}
