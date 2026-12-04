import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  profileCopy,
  aiDisciplines,
  operatingPrinciple,
  personalInfo,
  education,
  experience,
  principles,
  skillGroups,
  agentNote,
} from '../../data/portfolioData';
import Reveal from '../Reveal/Reveal';
import AgentAvatar from '../AgentAvatar/AgentAvatar';
import './Profile.css';

const AgentBot3D = lazy(() => import('../AgentBot3D/AgentBot3D'));
const canRender3D = typeof window !== 'undefined' && Boolean(window.WebGLRenderingContext);

const FACTS = [
  { key: 'BASE', value: personalInfo.location },
  { key: 'CURRENT', value: `${experience[0].title} @ ${experience[0].company}` },
  { key: 'EDUCATION', value: `${education[0].school} · ${education[0].date.replace('Expected Graduation: ', 'Class of ')}` },
  { key: 'CGPA', value: education[0].detail.replace('Current CGPA: ', '') },
];

export default function Profile() {
  const bayRef = useRef(null);
  const [botVisible, setBotVisible] = useState(false);

  useEffect(() => {
    const el = bayRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBotVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section profile" id="profile">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-index">
              <b>01</b> / PROFILE
            </div>
            <h2 className="section-title">
              The human <em>behind</em> the system.
            </h2>
          </div>
          <p className="section-note">
            Full-stack foundations, an AI-first direction, and a bias toward things that actually
            run in production.
          </p>
        </div>

        <div className="profile-grid">
          <Reveal className="profile-main">
            <p className="profile-lead">
              I build the layer where an idea becomes a working product — then look for the place
              where intelligence makes it genuinely better.
            </p>
            <div className="profile-copy">
              {profileCopy.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <dl className="profile-facts">
              {FACTS.map((fact) => (
                <div key={fact.key}>
                  <dt className="mono-sm muted">{fact.key}</dt>
                  <dd className="mono-sm">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal as="aside" className="profile-aside" delay={0.1}>
            <span className="mono-sm muted">OPERATING PRINCIPLES / 002</span>
            <ol className="principles">
              {principles.map((item, i) => (
                <li key={item.title}>
                  <span className="mono-sm sig">0{i + 1}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="ai-block">
          <div className="ai-head">
            <div className="section-index">
              <b>01.1</b> / AI STACK
            </div>
            <h3 className="ai-title">Two kinds of intelligence.</h3>
            <p className="section-note">
              One generates. One acts. Both need a human to decide what matters.
            </p>
          </div>

          <div className="ai-grid">
            {aiDisciplines.map((item) => (
              <Reveal className="ai-card corners" key={item.id}>
                <div className="ai-card-top">
                  <span className="tag tag-sig mono">
                    {item.tag} / {item.index}
                  </span>
                  <span className="mono-sm muted">{item.level}</span>
                </div>
                <h4 className="ai-card-title">{item.title}</h4>
                <p className="ai-card-lead">{item.lead}</p>
                <p className="ai-card-body">{item.body}</p>
                <div className="ai-stack">
                  {item.stack.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="ai-proof">
                  <span className="mono-sm sig">FIELD NOTE</span>
                  <p>{item.proof}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="toolkit">
          <span className="mono muted">Toolkit / 004</span>
          <div className="toolkit-grid">
            {skillGroups.map((group) => (
              <div className="toolkit-col" key={group.id}>
                <h4>{group.title}</h4>
                <p>{group.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>

        <Reveal className="principle-band corners">
          <span className="mono-sm sig">{operatingPrinciple.label}</span>
          <h3>{operatingPrinciple.title}</h3>
          <p>{operatingPrinciple.body}</p>
        </Reveal>

        <div className="agent-bay corners" ref={bayRef}>
          <div className="agent-bay-visual">
            {canRender3D && botVisible ? (
              <Suspense fallback={<AgentAvatar />}>
                <AgentBot3D />
              </Suspense>
            ) : (
              <AgentAvatar />
            )}
          </div>
          <div className="agent-bay-copy">
            <span className="mono-sm sig">NEXT STAGE / AGENT-01</span>
            <h3>Meet the bot that will speak for me.</h3>
            <p>
              This is the prototype: a live, wireframe bot that reacts to you. The full build is a
              3D avatar of me that becomes the interface to this site — a guide you can talk to
              instead of a page you scroll through.
            </p>
            <span className="mono-sm muted">{agentNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
