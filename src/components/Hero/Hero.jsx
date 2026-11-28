import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { heroHeadline, heroIntro, personalInfo, projects, education } from '../../data/portfolioData';
import SystemMap from '../SystemMap/SystemMap';
import Counter from '../Counter/Counter';
import './Hero.css';

const [line2Lead = '', line2Accent = '', line2Tail = ''] = heroHeadline.line2.split(
  /(smarter\.?)/i
);

const liveCount = projects.filter((project) => project.status === 'Live').length;
const cgpa = education[0]?.detail?.match(/[\d.]+/)?.[0] ?? '';

const PROOF = [
  { value: String(liveCount).padStart(2, '0'), label: 'products in production' },
  { value: String(projects.length).padStart(2, '0'), label: 'projects, each documented' },
  { value: cgpa, label: 'B.Tech CGPA · class of 2028' },
];

export default function Hero({ scrollToSection, entered }) {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-rail hero-in" style={{ '--d': '0.4s' }}>
          <span className="mono hero-rail-name">
            {personalInfo.name} <span className="hero-rail-sep">/</span> {personalInfo.role}
          </span>
          <span className="status status-live hero-rail-status">
            Open to SDE, Full-Stack & AI roles
          </span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="hero-mask">
                <span className="hero-line">{heroHeadline.line1}</span>
              </span>
              <span className="hero-mask has-field">
                <span className="hero-line hero-line-outline">
                  {line2Lead}
                  <em>{line2Accent}</em>
                  {line2Tail}
                </span>
              </span>
            </h1>

            <p className="hero-intro hero-in" style={{ '--d': '0.66s' }}>
              {heroIntro}
            </p>

            <div className="hero-actions hero-in" style={{ '--d': '0.78s' }}>
              <button className="btn btn-solid" onClick={() => scrollToSection('work')}>
                Selected work <FiArrowDown size={14} />
              </button>
              <a
                className="btn btn-ghost"
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé <FiArrowUpRight size={14} />
              </a>
            </div>

            <ul className="hero-links hero-in" style={{ '--d': '0.9s' }}>
              <li>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                  <FiGithub size={15} /> GitHub
                </a>
              </li>
              <li>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  <FiLinkedin size={15} /> LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </li>
            </ul>
          </div>

          <div className="hero-visual hero-in" style={{ '--d': '0.55s' }}>
            <SystemMap />
          </div>
        </div>

        <ul className="hero-proof hero-in" style={{ '--d': '1s' }}>
          {PROOF.map((item) => (
            <li key={item.label}>
              <b>
                <Counter value={item.value} run={entered} />
              </b>
              <span className="mono">{item.label}</span>
            </li>
          ))}
        </ul>

        <div className="hero-foot hero-in" style={{ '--d': '1.1s' }}>
          <span className="mono">B.Tech CSE · MAIT · class of 2028</span>
          <span className="mono hero-foot-scroll">Scroll to inspect ↓</span>
          <span className="mono">Portfolio — ed. 2026</span>
        </div>
      </div>
    </section>
  );
}
