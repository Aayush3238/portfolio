import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import {
  heroHeadline,
  heroIntro,
  heroKicker,
  heroFacts,
  marqueeTech,
  personalInfo,
  projects,
  education,
} from '../../data/portfolioData';
import AgentAvatar from '../AgentAvatar/AgentAvatar';
import './Hero.css';

const liveCount = projects.filter((p) => p.status === 'Live').length;
const cgpa = education[0]?.detail?.match(/[\d.]+/)?.[0] ?? '';

export default function Hero({ scrollToSection }) {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-top mono">
          <span>Portfolio / 2026</span>
          <span>{personalInfo.location}</span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">{heroKicker}</span>

            <h1 className="hero-title">
              <span className="hero-line">{heroHeadline.line1}</span>
              <span className="hero-line hero-line-italic">{heroHeadline.line2}</span>
            </h1>

            <p className="hero-intro">{heroIntro}</p>

            <div className="btn-row hero-actions">
              <button className="btn btn-solid" onClick={() => scrollToSection('work')}>
                See the work <FiArrowDown size={15} />
              </button>
              <a
                className="btn"
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé <FiArrowUpRight size={15} />
              </a>
            </div>

            <ul className="hero-stats">
              <li>
                <b>{String(liveCount).padStart(2, '0')}</b>
                <span className="mono-sm">products in production</span>
              </li>
              <li>
                <b>{String(projects.length).padStart(2, '0')}</b>
                <span className="mono-sm">systems documented</span>
              </li>
              <li>
                <b>{cgpa}</b>
                <span className="mono-sm">B.Tech CGPA</span>
              </li>
            </ul>

            <ul className="hero-links mono-sm">
              <li>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email} ↗</a>
              </li>
            </ul>
          </div>

          <aside className="hero-aside">
            <span className="mono muted hero-aside-label">A few facts first</span>
            <dl className="hero-facts">
              {heroFacts.map((fact) => (
                <div className="hero-fact" key={fact.key}>
                  <dt className="mono-sm muted">{fact.key}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="hero-note">
              <AgentAvatar />
              <div>
                <span className="mono-sm rust">AGENT-01</span>
                <p>A 3D version of me is on the way.</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="hero-foot mono-sm">
          <button onClick={() => scrollToSection('profile')}>Read on ↓</button>
          <span className="hero-tools">{marqueeTech.slice(0, 4).join(' · ')}</span>
          <span>
            {String(projects.length).padStart(2, '0')} systems / {String(liveCount).padStart(2, '0')} live
          </span>
        </div>
      </div>
    </section>
  );
}
