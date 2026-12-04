# Portfolio — Humanist Editorial (v3)

The third iteration moves away from the dark-neon "AI portfolio" look entirely. Research into
award-winning portfolios (Huy Phan, G. Colombel, Neutomni, Nan Yu, and the 2026 Awwwards/Arche
round-ups) converged on a very different visual language:

- **Warm paper** (`#f4f0e7`) instead of near-black
- **One expressive serif** (Instrument Serif) instead of a generic grotesk
- **Rust red** (`#b23a22`) instead of lime/cyan/purple neon
- **Editorial composition** — ruled columns, big faint type, generous margins — instead of
  telemetry panels, grid backgrounds and three-card feature rows

The GenAI / Agentic AI content and the AGENT-01 3D bot from v2 are retained, now presented as an
editorial note and a dark "plate" inset rather than a console panel.

## Direction history

- v1 — Editorial Paper / Vermilion
- v2 — Signal Console (dark + lime): rejected as too close to the generic AI-template look
- **v3 — Humanist Editorial / Rust on paper** (current)

## Where to edit things

- **All content** — `src/data/portfolioData.js`
- **Design tokens and shared styles** — `src/index.css`
- **Sections** — `src/components/<Section>/` (each has its own CSS)
- **SEO / prerendered crawler content** — `vite.config.js`
- **Page shell, routing and section order** — `src/App.jsx`

## The 3D bot

`src/components/AgentBot3D/AgentBot3D.jsx` is a wireframe prototype of **AGENT-01** (React Three
Fiber + drei), lazily loaded when its section nears the viewport. Replace it with the full avatar
model when ready. `AgentAvatar` is the SVG fallback.

## Commands

```bash
npm run dev      # local dev server
npm run build    # production build into dist/
npm run lint     # oxlint
npm run preview  # preview the production build
```
