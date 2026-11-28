import { useEffect, useRef } from 'react';
import { experience, education } from '../../data/portfolioData';
import Reveal from '../Reveal/Reveal';
import './Experience.css';

const timeline = [
  ...experience.map((item) => ({ ...item, kind: 'work' })),
  ...education.map((item) => ({
    ...item,
    kind: 'education',
    title: item.degree,
    date: item.date,
  })),
];

export default function Experience() {
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = rect.height + vh * 0.5;
      const progress = (vh * 0.72 - rect.top) / span;
      const p = Math.max(0, Math.min(1, progress));
      el.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <header className="section-head">
          <Reveal>
            <span className="section-index">
              <b>03</b> Experience
            </span>
            <h2 className="section-title">
              Where the work <em>happens.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="section-note">
              A production engineering team, real users on the other end, and a degree still in
              progress.
            </p>
          </Reveal>
        </header>

        <div className="exp-list" ref={listRef}>
          <span className="exp-spine" aria-hidden="true" />
          <span className="exp-spine-fill" aria-hidden="true" />

          {timeline.map((item) => (
            <Reveal
              key={`${item.kind}-${item.title}`}
              as="article"
              className="exp-item"
              margin="-40px"
            >
              <div className="exp-when">
                <span className="mono exp-date">{item.date}</span>
                <span className="mono exp-kind" data-kind={item.kind}>
                  {item.kind === 'work' ? 'Experience' : 'Education'}
                </span>
              </div>

              <div>
                <h3 className="exp-role">{item.title}</h3>
                <p className="exp-org mono">{item.org}</p>
                {item.desc && <p className="exp-desc">{item.desc}</p>}
                {item.detail && <p className="mono exp-detail">{item.detail}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
