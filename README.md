# Portfolio — Signal Console (v2)

A complete redesign of Aayush Kumar's portfolio. The old "editorial paper / vermilion" theme was
replaced by an industrial **signal console**: near-black instrument panels, hairline technical
grid, one acid-lime signal colour, oversized Space Grotesk type, and a human-in-the-loop narrative
that frames the site as an operator console for generative and agentic AI work.

## Design directions explored

- **A — Signal Console** (chosen): dark instrument panel, mono telemetry, acid lime `#c6ff4a`.
- **B — Blueprint**: navy drafting grid and cyan annotations.
- **C — Editorial Brutalist**: bone paper, oversized type, vermilion ink.

Explorations live in Stitch: [Signal Console canvas](https://stitch.google.com/projects/1326227411495039381).

## Where to edit things

- **All content** — `src/data/portfolioData.js` (bio, AI disciplines, projects, log, socials,
  availability, marquee tooling).
- **Design tokens and shared styles** — `src/index.css`.
- **Sections** — `src/components/<Section>/` (each has its own CSS).
- **SEO / prerendered crawler content** — `vite.config.js`.
- **Page shell, routing and section order** — `src/App.jsx`.

## The 3D bot

`src/components/AgentBot3D/AgentBot3D.jsx` is a live, wireframe prototype of **AGENT-01** (React
Three Fiber + drei). It loads lazily only when the agent bay nears the viewport, with
`AgentAvatar` (SVG) as the fallback. Replace `AgentBot3D` with the full avatar model when ready;
`src/data/portfolioData.js` holds the `agentNote` copy.

## Commands

```bash
npm run dev      # local dev server
npm run build    # production build into dist/
npm run lint     # oxlint
npm run preview  # preview the production build
```
