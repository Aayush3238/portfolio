import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import {
  heroHeadline,
  heroIntro,
  heroKicker,
  personalInfo,
  systemLine,
  projects,
} from '../../data/portfolioData';
import AgentAvatar from '../AgentAvatar/AgentAvatar';
import './Hero.css';

const WAVE = [8, 14, 22, 11, 28, 17, 34, 13, 24, 9, 19, 30, 12, 21, 7];
const liveCount = projects.filter((p) => p.status === 'Live').length;

export default function Hero({ scrollToSection }) {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-top mono">
          <span>PORTFOLIO / 2026</span>
          <span className="hero-top-center">
            SYS.STATUS <b className="sig">NOMINAL</b>
          </span>
          <span>INDIA / REMOTE</span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <span className="kicker hero-kicker">{heroKicker}</span>

            <h1 className="hero-title">
              <span className="hero-mask">
                <span className="hero-line">{heroHeadline.line1}</span>
              </span>
              <span className="hero-mask">
                <span className="hero-line hero-line-sig">
                  {heroHeadline.line2}
                  <span className="hero-caret" aria-hidden="true" />
                </span>
              </span>
            </h1>

            <p className="hero-intro">{heroIntro}</p>

            <div className="btn-row hero-actions">
              <button className="btn btn-solid" onClick={() => scrollToSection('work')}>
                Explore systems <FiArrowDown size={14} />
              </button>
              <a
                className="btn"
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé <FiArrowUpRight size={14} />
              </a>
            </div>

            <ul className="hero-links mono-sm">
              <li>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                  <FiGithub size={14} /> GITHUB
                </a>
              </li>
              <li>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  <FiLinkedin size={14} /> LINKEDIN
                </a>
              </li>
              <li>
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email.toUpperCase()}</a>
              </li>
            </ul>
          </div>

          <aside className="hero-side">
            <div className="status-panel corners">
              <div className="status-panel-head mono">
                <span>OPERATOR STATUS</span>
                <span className="dot dot-pulse" />
              </div>
              <dl className="sys-list">
                {systemLine.map((row) => (
                  <div className="sys-row" key={row.key}>
                    <dt className="mono-sm">{row.key}</dt>
                    <dd className="mono-sm">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="signal-strip">
                <span className="mono-sm">LIVE SIGNAL</span>
                <div className="waveform" aria-hidden="true">
                  {WAVE.map((h, i) => (
                    <span
                      key={i}
                      style={{ '--h': `${h}px`, '--d': `${i * 0.09}s` }}
                    />
                  ))}
                </div>
                <span className="mono-sm sig">24 Hz</span>
              </div>
            </div>

            <div className="agent-slot corners">
              <AgentAvatar />
              <div className="agent-slot-meta">
                <span className="mono-sm sig">AGENT-01</span>
                <span className="mono-sm muted">3D BOT · IN PROGRESS</span>
              </div>
            </div>
          </aside>
        </div>

        <div className="hero-bottom mono-sm">
          <button onClick={() => scrollToSection('profile')}>SCROLL TO INSPECT ↓</button>
          <span>
            {String(projects.length).padStart(2, '0')} SYSTEMS · {String(liveCount).padStart(2, '0')} LIVE
          </span>
          <span>ED. 2026 / v2</span>
        </div>
      </div>
    </section>
  );
}
