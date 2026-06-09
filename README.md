# Center for Climate Adaptation

A speculative research-institute website — cyborg-elegant, bioluminescent, forward-thinking. Built as a custom, non-template front-end with a bespoke brand identity and dynamic, generative components.

## Identity
- **Palette:** void black · bone white · acid-bio lime (`#cdf564`) · cyber teal (`#3debd3`) · signal orange (`#ff6a3d`)
- **Type:** Space Grotesk (display) · JetBrains Mono (meta/labels) · Newsreader italic (editorial counterpoint)
- **Motion:** Lenis smooth scroll, custom blend-mode cursor, magnetic buttons, kinetic type, generative canvas systems

## Sections
- **Hero** — live generative "climate field": noise-driven topographic contours + gradient-riding particles
- **Speculative Cartographies** — interactive SVG map with linked field sites
- **Investigative Documentaries** — 3D-tilt hover cards with spotlight reveal
- **Manifesto** — kinetic outline marquee + stats
- **Research & Publications** — expandable archival index
- **The Lab** — three live experiments (Gray–Scott reaction–diffusion, boids swarm, entropy clock)

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
```
Build for production:
```bash
npm run build && npm run preview
```

## Stack
Vite + React 18, vanilla Canvas/SVG for all generative visuals (no heavy 3D deps), GSAP + Lenis for motion.
