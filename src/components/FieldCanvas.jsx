import { useEffect, useRef } from 'react'

// Generative "climate field": animated topographic contour lines driven by a
// value-noise field, with drifting particles riding the gradient. Pure canvas,
// no deps — reads as data-terrain / cyborg cartography.
export default function FieldCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, dpr, raf, t = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // --- tiny value-noise (hash-based, smooth) ---
    const hash = (x, y) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
      return n - Math.floor(n)
    }
    const lerp = (a, b, t) => a + (b - a) * t
    const smooth = (t) => t * t * (3 - 2 * t)
    const noise = (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y)
      const xf = x - xi, yf = y - yi
      const u = smooth(xf), v = smooth(yf)
      const a = hash(xi, yi), b = hash(xi + 1, yi)
      const c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1)
      return lerp(lerp(a, b, u), lerp(c, d, u), v)
    }
    const field = (x, y, time) =>
      noise(x * 1.4 + time * 0.15, y * 1.4) * 0.6 +
      noise(x * 3.1 - time * 0.1, y * 3.1) * 0.3 +
      noise(x * 6.2, y * 6.2 + time * 0.2) * 0.1

    // particles drift uphill along the field gradient
    let particles = []
    const seedParticles = () => {
      const count = Math.min(160, Math.floor((w * h) / 14000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        life: Math.random() * 100,
      }))
    }

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seedParticles()
    }

    const scale = 0.0026   // spatial frequency of the noise across pixels
    const levels = 14      // number of contour bands

    const draw = () => {
      t += reduce ? 0 : 0.0016
      ctx.clearRect(0, 0, w, h)

      // contour lines via marching-rows threshold crossings (cheap & pretty)
      const step = 9
      for (let li = 0; li < levels; li++) {
        const level = li / levels
        const near = Math.abs((((t * 6) % levels) / levels) - level)
        const glow = near < 0.06
        ctx.beginPath()
        for (let y = 0; y < h; y += step) {
          let pen = false
          for (let x = 0; x <= w; x += step) {
            const f = field(x * scale, y * scale, t)
            const on = (f % (1 / levels)) < (1 / levels) * 0.5 && Math.floor(f * levels) === li
            if (on) {
              if (!pen) { ctx.moveTo(x, y); pen = true }
              else ctx.lineTo(x, y)
            } else pen = false
          }
        }
        const a = 0.05 + level * 0.06
        ctx.strokeStyle = glow
          ? `rgba(205,245,100,${0.30 + 0.2})`
          : `rgba(150,170,150,${a})`
        ctx.lineWidth = glow ? 1.4 : 0.7
        ctx.shadowBlur = glow ? 10 : 0
        ctx.shadowColor = 'rgba(205,245,100,0.6)'
        ctx.stroke()
      }
      ctx.shadowBlur = 0

      // particles
      for (const p of particles) {
        const e = 1.2
        const fx = field((p.x + e) * scale, p.y * scale, t) - field((p.x - e) * scale, p.y * scale, t)
        const fy = field(p.x * scale, (p.y + e) * scale, t) - field(p.x * scale, (p.y - e) * scale, t)
        const ang = Math.atan2(fy, fx) + Math.PI / 2
        const spd = reduce ? 0 : 0.9
        p.x += Math.cos(ang) * spd
        p.y += Math.sin(ang) * spd
        p.life -= 1
        if (p.life <= 0 || p.x < 0 || p.x > w || p.y < 0 || p.y > h) {
          p.x = Math.random() * w; p.y = Math.random() * h; p.life = 60 + Math.random() * 120
        }
        ctx.fillStyle = 'rgba(61,235,211,0.55)'
        ctx.fillRect(p.x, p.y, 1.4, 1.4)
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} className="field-canvas" aria-hidden="true" />
}
