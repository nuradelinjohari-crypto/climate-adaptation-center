import { useEffect } from 'react'
import Lenis from 'lenis'

// Lenis smooth scroll, exposes scroll progress on <html> as --scroll
export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    lenis.on('scroll', ({ progress }) => {
      document.documentElement.style.setProperty('--scroll', progress ?? 0)
    })
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [])
}

// IntersectionObserver-driven reveal for any element with .reveal
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const delay = e.target.dataset.delay || 0
          e.target.style.transitionDelay = `${delay}ms`
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// Magnetic effect for elements with .magnetic
export function useMagnetic() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    const els = [...document.querySelectorAll('.magnetic')]
    const handlers = els.map((el) => {
      const strength = parseFloat(el.dataset.strength || 0.4)
      const move = (e) => {
        const r = el.getBoundingClientRect()
        const x = e.clientX - (r.left + r.width / 2)
        const y = e.clientY - (r.top + r.height / 2)
        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
      }
      const reset = () => { el.style.transform = 'translate(0,0)' }
      el.addEventListener('mousemove', move)
      el.addEventListener('mouseleave', reset)
      return { el, move, reset }
    })
    return () => handlers.forEach(({ el, move, reset }) => {
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', reset)
    })
  }, [])
}
