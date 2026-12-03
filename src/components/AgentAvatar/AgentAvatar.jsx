import './AgentAvatar.css';

/* Lightweight SVG wireframe of AGENT-01. The 3D bot is the next stage:
   replace this SVG with <AgentBot3D /> when the full model is ready. */
export default function AgentAvatar({ className = '' }) {
  return (
    <div className={`agent-avatar ${className}`} role="img" aria-label="AGENT-01 wireframe bot avatar">
      <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <defs>
          <clipPath id="bot-head-clip">
            <path d="M56 42 H144 L163 96 L139 158 H61 L37 96 Z" />
          </clipPath>
        </defs>

        {/* antenna */}
        <path d="M100 42 V14" className="a-line" />
        <circle cx="100" cy="10" r="5" className="a-fill" />
        <path d="M88 20 H112" className="a-line-dim" />

        {/* head shell */}
        <path d="M56 42 H144 L163 96 L139 158 H61 L37 96 Z" className="a-line a-head" />
        <path d="M61 56 H139 L153 96 L133 146 H67 L47 96 Z" className="a-line-dim" />

        {/* ears */}
        <rect x="25" y="84" width="12" height="26" className="a-line" />
        <rect x="163" y="84" width="12" height="26" className="a-line" />

        {/* face grid */}
        <g clipPath="url(#bot-head-clip)" className="a-grid">
          <path d="M100 42 V158" />
          <path d="M37 96 H163" />
          <path d="M47 70 H153" />
          <path d="M49 124 H151" />
          <path d="M70 42 L88 158" />
          <path d="M130 42 L112 158" />
        </g>

        {/* eyes */}
        <rect x="65" y="78" width="24" height="12" className="a-fill" />
        <rect x="111" y="78" width="24" height="12" className="a-fill" />
        <path d="M68 81 H86 M114 81 H132" className="a-cut" />

        {/* mouth / voice grille */}
        <rect x="80" y="112" width="40" height="18" className="a-line" />
        <path d="M85 117 H115 M85 122 H115 M85 127 H115" className="a-line-dim" />

        {/* scan sweep */}
        <g clipPath="url(#bot-head-clip)">
          <rect x="30" y="40" width="140" height="2" className="a-scan" />
        </g>

        {/* registration labels */}
        <path d="M12 12 H30 M12 12 V30" className="a-mark" />
        <path d="M188 188 H170 M188 188 V170" className="a-mark" />
      </svg>
    </div>
  );
}
