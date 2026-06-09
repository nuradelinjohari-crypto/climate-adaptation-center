export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="footer__cta reveal">
          <p className="eyebrow">Work with the Center</p>
          <h2 className="footer__big display-l">
            Let's map the <span className="serif-it">unmappable.</span>
          </h2>
          <a href="mailto:field@cca.earth" className="footer__mail magnetic" data-strength="0.2">
            field@cca.earth ↗
          </a>
        </div>

        <div className="footer__grid">
          <div className="footer__col">
            <span className="meta">Index</span>
            <a href="#cartographies">Cartographies</a>
            <a href="#documentaries">Documentaries</a>
            <a href="#research">Research</a>
            <a href="#lab">The Lab</a>
          </div>
          <div className="footer__col">
            <span className="meta">Channels</span>
            <a href="#">Instagram</a>
            <a href="#">Are.na</a>
            <a href="#">Newsletter</a>
            <a href="#">RSS / data</a>
          </div>
          <div className="footer__col">
            <span className="meta">Station</span>
            <p>51.5074°N, 0.1278°W<br />Fieldstation 01<br />London / planetary</p>
          </div>
          <div className="footer__col footer__mark">
            <span className="nav__mark" aria-hidden="true" />
            <span className="nav__name">CCA<em>°</em></span>
          </div>
        </div>

        <div className="footer__base meta">
          <span>© 2031–2036 Center for Climate Adaptation</span>
          <span>future-perfect · built for a planet in flux</span>
        </div>
      </div>
    </footer>
  )
}
