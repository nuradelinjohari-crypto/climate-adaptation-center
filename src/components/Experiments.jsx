import { useEffect, useRef } from 'react'
import { SectionHead } from './Cartographies'

export default function Experiments() {
  return (
    <section className="section lab" id="lab">
      <div className="wrap">
        <SectionHead index="04" kicker="The Lab · live experiments"
          title={<>Instruments still <span className="serif-it">warm to the touch.</span></>} />

        <div className="lab__grid">
          <ExpTile title="Reaction–Diffusion Reef" code="EXP-Σ12" status="running"
            blurb="Synthetic coral grown from a Gray–Scott model, tuned to ocean-acidity scenarios.">
            <ReefCanvas />
          </ExpTile>

          <div className="lab__col">
            <ExpTile small title="Swarm Forecast" code="EXP-Σ08" status="running"
              blurb="Boids re-tasked as a migratory-pressure predictor.">
              <SwarmCanvas />
            </ExpTile>
            <ExpTile small title="Entropy Clock" code="EXP-Σ03" status="idle"
              blurb="A timepiece that runs faster as the grid destabilizes.">
              <EntropyCanvas />
            </ExpTile>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExpTile({ title, code, status, blurb, small, children }) {
  return (
    <article className={`exp reveal ${small ? 'exp--sm' : ''}`} data-hot>
      <div className="exp__stage">{children}</div>
      <div className="exp__overlay">
        <div className="exp__top">
          <span className="meta">{code}</span>
          <span className={`exp__status meta ${status}`}><i />{status}</span>
        </div>
        <div className="exp__bottom">
          <h3 className="exp__title">{title}</h3>
          <p className="exp__blurb">{blurb}</p>
        </div>
      </div>
    </article>
  )
}

/* ---- Gray-Scott reaction-diffusion (downscaled grid for perf) ---- */
function ReefCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    const W = 140, H = 90
    c.width = W; c.height = H
    let a = new Float32Array(W * H).fill(1)
    let b = new Float32Array(W * H).fill(0)
    const seed = (n, rad) => {
      for (let i = 0; i < n; i++) {
        const x = (Math.random() * W) | 0, y = (Math.random() * H) | 0
        for (let dx = -rad; dx <= rad; dx++) for (let dy = -rad; dy <= rad; dy++) {
          const xi = (x + dx + W) % W, yi = (y + dy + H) % H
          b[yi * W + xi] = 1
        }
      }
    }
    seed(40, 3)
    const Da = 0.16, Db = 0.08, f = 0.055, k = 0.062  // stable "coral" params
    let na = new Float32Array(W * H), nb = new Float32Array(W * H)
    const img = ctx.createImageData(W, H)
    let raf, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const lap = (arr, x, y) => {
      const i = y * W + x
      const l = arr[y * W + (x - 1 + W) % W], r = arr[y * W + (x + 1) % W]
      const u = arr[((y - 1 + H) % H) * W + x], d = arr[((y + 1) % H) * W + x]
      return l + r + u + d - 4 * arr[i]
    }
    const iterate = (passes) => {
      for (let s = 0; s < passes; s++) {
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const i = y * W + x
          const ab2 = a[i] * b[i] * b[i]
          na[i] = a[i] + (Da * lap(a, x, y) - ab2 + f * (1 - a[i]))
          nb[i] = b[i] + (Db * lap(b, x, y) + ab2 - (k + f) * b[i])
        }
        ;[a, na] = [na, a];[b, nb] = [nb, b]
      }
    }
    iterate(1500) // warm up so structure is already visible on first paint
    const paint = () => {
      for (let i = 0; i < W * H; i++) {
        const t = Math.max(0, Math.min(1, b[i] * 2.4)) // reaction intensity
        const p = i * 4
        img.data[p] = 8 + t * (205 - 8)
        img.data[p + 1] = 18 + t * (245 - 18)
        img.data[p + 2] = 24 + t * (100 - 24)
        img.data[p + 3] = 255
      }
      ctx.putImageData(img, 0, 0)
    }
    const step = () => { iterate(6); paint(); if (!reduce) raf = requestAnimationFrame(step) }
    paint()
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={ref} className="exp__canvas" aria-hidden="true" />
}

/* ---- Boids swarm ---- */
function SwarmCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    let w, h, raf
    const N = 70
    const boids = Array.from({ length: N }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.004, vy: (Math.random() - 0.5) * 0.004,
    }))
    const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w; c.height = h }
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of boids) {
        let ax = 0, ay = 0, cnt = 0, cx = 0, cy = 0
        for (const q of boids) {
          const dx = q.x - p.x, dy = q.y - p.y
          const d = Math.hypot(dx, dy)
          if (d > 0 && d < 0.12) { ax -= dx / d * 0.0002; ay -= dy / d * 0.0002; cx += q.x; cy += q.y; cnt++ }
        }
        if (cnt) { ax += (cx / cnt - p.x) * 0.0008; ay += (cy / cnt - p.y) * 0.0008 }
        p.vx = (p.vx + ax) * 0.99; p.vy = (p.vy + ay) * 0.99
        const sp = Math.hypot(p.vx, p.vy), max = 0.006
        if (sp > max) { p.vx = p.vx / sp * max; p.vy = p.vy / sp * max }
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x += 1; if (p.x > 1) p.x -= 1
        if (p.y < 0) p.y += 1; if (p.y > 1) p.y -= 1
        ctx.fillStyle = 'rgba(61,235,211,0.85)'
        ctx.fillRect(p.x * w, p.y * h, 2, 2)
      }
      raf = requestAnimationFrame(tick)
    }
    resize(); window.addEventListener('resize', resize)
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="exp__canvas" aria-hidden="true" />
}

/* ---- Entropy clock: orbiting arcs that jitter ---- */
function EntropyCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    let w, h, raf, t = 0
    const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w; c.height = h }
    const tick = () => {
      t += 0.01
      ctx.clearRect(0, 0, w, h)
      const cx = w / 2, cy = h / 2
      for (let i = 0; i < 5; i++) {
        const r = 10 + i * 9
        const jitter = (Math.random() - 0.5) * (i * 0.18)
        const a0 = t * (1 + i * 0.3) + jitter
        ctx.beginPath()
        ctx.arc(cx, cy, r, a0, a0 + 1.4 + i * 0.2)
        ctx.strokeStyle = i % 2 ? 'rgba(205,245,100,0.8)' : 'rgba(61,235,211,0.7)'
        ctx.lineWidth = 1.4
        ctx.stroke()
      }
      raf = requestAnimationFrame(tick)
    }
    resize(); window.addEventListener('resize', resize)
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="exp__canvas" aria-hidden="true" />
}
