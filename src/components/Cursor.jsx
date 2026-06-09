import { useEffect, useRef } from 'react'

// Bespoke cursor: a hard dot that tracks instantly + a ring that lags and
// swells over interactive elements. Uses difference blend so it reads on any bg.
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    const d = dot.current, r = ring.current
    let mx = innerWidth / 2, my = innerHeight / 2
    let rx = mx, ry = my

    const move = (e) => {
      mx = e.clientX; my = e.clientY
      d.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`
    }
    const raf = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      r.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`
      requestAnimationFrame(raf)
    }
    const over = (e) => {
      if (e.target.closest('a, button, .magnetic, [data-hot]')) r.classList.add('hot')
    }
    const out = (e) => {
      if (e.target.closest('a, button, .magnetic, [data-hot]')) r.classList.remove('hot')
    }
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    const id = requestAnimationFrame(raf)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
      cancelAnimationFrame(id)
    }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
