import { useEffect, useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import './Nav.css';

const LINKS = [
  { id: 'profile', num: '01', label: 'Profile' },
  { id: 'work', num: '02', label: 'Systems' },
  { id: 'log', num: '03', label: 'Log' },
  { id: 'signals', num: '04', label: 'Activity' },
  { id: 'contact', num: '05', label: 'Contact' },
];

export default function Nav({ route, scrollToSection }) {
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [route.name]);
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1080) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className="nav">
        <div className="nav-inner container">
          <button className="brand" onClick={() => go('top')} aria-label="Back to top">
            <span className="brand-name">Aayush Kumar</span>
            <span className="brand-rule" />
            <span className="brand-role mono-sm">Full-stack / AI engineer</span>
          </button>

          <nav className="nav-links" aria-label="Primary">
            {LINKS.map((link) => (
              <button className="nav-link" key={link.id} onClick={() => go(link.id)}>
                {link.label}
              </button>
            ))}
          </nav>

          <div className="nav-right">
            <span className="nav-available mono-sm">
              <span className="nav-dot" /> Open to work
            </span>
            <button
              className={`nav-toggle ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`nav-mobile ${open ? 'is-open' : ''}`}>
        <div className="nav-mobile-inner container">
          <span className="mono muted">Index / 001—005</span>
          {LINKS.map((link) => (
            <button className="nav-mobile-link" key={link.id} onClick={() => go(link.id)}>
              <span className="mono rust">{link.num}</span>
              {link.label}
            </button>
          ))}
          <a className="nav-mobile-mail mono" href={`mailto:${personalInfo.email}`}>
            {personalInfo.email} ↗
          </a>
        </div>
      </div>
    </>
  );
}
