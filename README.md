# MB.03 — Play Beyond Gravity

A premium, scroll-driven sneaker landing page for the (fictional) PUMA × LaMelo
Ball MB.03 drop. Built with Vite, React, Tailwind CSS, React Three Fiber and
GSAP ScrollTrigger.

## Stack

- **Vite + React** — toolchain and component layer
- **Tailwind CSS** — styling and layout
- **@react-three/fiber + @react-three/drei** — 3D scene, GLTF model, contact
  shadows, environment lighting
- **Framer Motion** — scroll-triggered text reveals, staggered letter
  animation, hover/CTA micro-interactions
- **GSAP + ScrollTrigger** — scroll-linked progress driver for the 3D scene
  and the background hue rotation

## Setup

```bash
cd sneaker-landing
npm install
npm run dev
```

Vite serves the app at <http://localhost:5173>.

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
sneaker-landing/
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── scrollState.js          # shared mutable refs (scroll progress, focus)
    └── components/
        ├── Canvas3D.jsx        # full-screen R3F canvas, GLTF sneaker, particles, pedestal
        ├── AnimatedText.jsx    # letter-stagger reveal helper
        ├── Hero.jsx            # "PLAY BEYOND GRAVITY" hero + CTA
        ├── FeatureSection.jsx  # alternating feature panels
        └── Footer.jsx          # glassmorphism contact card
```

## How the scroll choreography works

1. `App.jsx` sets up a single GSAP ScrollTrigger with `scrub: true`. On every
   update it writes `self.progress` (0..1) into a module-level ref
   (`scrollState.progressRef`) and hue-rotates the animated CSS gradient.
2. `Canvas3D.jsx` reads `progressRef.current` inside `useFrame` so rotation,
   floating, particle opacity and pedestal visibility update each frame
   without triggering React re-renders.
3. Each `FeatureSection` registers an IntersectionObserver and writes its
   index to `featureFocusRef.current` when in view. The 3D scene lerps the
   shoe toward a per-feature target rotation while it is in focus.
4. As scroll progress passes ~0.78 the shoe lerps to upright on the pedestal
   and the contact shadow grounds it.

## Notes

- The placeholder GLTF model is loaded from a public CDN. If it fails to
  load (offline / CDN issue), swap `MODEL_URL` in `Canvas3D.jsx` for any
  other GLTF/GLB sneaker model.
- The canvas wrapper has `pointer-events: none`, so the 3D layer never
  blocks clicks on UI. Interactive elements (CTA buttons, social icons,
  email input) re-enable pointer events individually.
- Designed mobile-first; the alternating feature layout collapses to a
  single column under `md`.
