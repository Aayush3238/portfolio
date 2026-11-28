import { useState } from 'react';
import './SystemMap.css';

const NODES = [
  { id: 'client', x: 14, y: 26, w: 138, h: 68, index: '01', label: 'Interface', sub: 'ui · state' },
  { id: 'api', x: 174, y: 26, w: 138, h: 68, index: '02', label: 'API', sub: 'routes · auth' },
  { id: 'store', x: 334, y: 26, w: 138, h: 68, index: '03', label: 'Store', sub: 'pg · redis' },
  { id: 'worker', x: 334, y: 206, w: 138, h: 68, index: '04', label: 'Worker', sub: 'jobs · retries' },
  { id: 'ship', x: 174, y: 206, w: 138, h: 68, index: '05', label: 'Ship', sub: 'ci · monitor' },
];

const LINKS = [
  { id: 'l1', from: 'client', to: 'api', d: 'M152 60 H174' },
  { id: 'l2', from: 'api', to: 'store', d: 'M312 60 H334' },
  { id: 'l3', from: 'store', to: 'worker', d: 'M403 94 V206' },
  { id: 'l4', from: 'worker', to: 'ship', d: 'M334 240 H312' },
  { id: 'l5', from: 'ship', to: 'api', d: 'M243 206 V112 C243 96 232 94 214 94', loop: true },
];

export default function SystemMap() {
  const [active, setActive] = useState(null);

  const isLit = (link) => active && (link.from === active || link.to === active);

  return (
    <figure className="sysmap" aria-label="End-to-end system schematic">
      <figcaption className="sysmap-head">
        <span className="sysmap-title">SYS.MAP / FULL-STACK PATH</span>
        <span className="sysmap-chip">How a request moves</span>
      </figcaption>

      <div className="sysmap-canvas">
        <svg viewBox="0 0 486 300" role="img" aria-label="Interface to ship workflow diagram">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0 L10 5 L0 10 z" />
            </marker>
            <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0 H0 V24" fill="none" stroke="rgba(12,12,13,0.07)" strokeWidth="1" />
            </pattern>
          </defs>

          <rect width="486" height="300" fill="url(#grid)" />

          <g className="sysmap-links">
            {LINKS.map((link, i) => (
              <g
                key={link.id}
                className={`sysmap-link-group ${isLit(link) ? 'is-lit' : ''}`}
                style={{ animationDelay: `${0.5 + i * 0.18}s` }}
              >
                <path
                  className={`sysmap-link ${link.loop ? 'sysmap-link-loop' : ''}`}
                  d={link.d}
                  fill="none"
                  pathLength="1"
                  markerEnd={link.loop ? undefined : 'url(#arrow)'}
                />
                <path className="sysmap-pulse" d={link.d} fill="none" pathLength="1" />
              </g>
            ))}
          </g>

          <g className="sysmap-nodes">
            {NODES.map((node, i) => (
              <g
                key={node.id}
                className={`sysmap-node ${active === node.id ? 'is-active' : ''}`}
                tabIndex={0}
                role="button"
                aria-label={`${node.label}: ${node.sub}`}
                onMouseEnter={() => setActive(node.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(node.id)}
                onBlur={() => setActive(null)}
                style={{ animationDelay: `${0.15 + i * 0.09}s` }}
              >
                <rect
                  x={node.x + 4}
                  y={node.y + 4}
                  width={node.w}
                  height={node.h}
                  className="sysmap-node-shadow"
                />
                <rect x={node.x} y={node.y} width={node.w} height={node.h} className="sysmap-node-box" />
                <text x={node.x + 12} y={node.y + 20} className="sysmap-node-index">
                  {node.index}
                </text>
                <text x={node.x + 12} y={node.y + 43} className="sysmap-node-label">
                  {node.label}
                </text>
                <text x={node.x + 12} y={node.y + 59} className="sysmap-node-sub">
                  {node.sub}
                </text>
              </g>
            ))}
          </g>

          <text x="14" y="288" className="sysmap-note">
            every stage holds its own contract
          </text>
          <text x="472" y="288" textAnchor="end" className="sysmap-note">
            rev. 02 / 2026
          </text>
        </svg>
      </div>

      <div className="sysmap-foot">
        <span>Interface to deploy, one pass</span>
        <span>Select a stage to trace it</span>
      </div>
    </figure>
  );
}
