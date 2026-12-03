import { useEffect, useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import './Nav.css';

const LINKS = [
  { id: 'profile', num: '01', label: 'PROFILE' },
  { id: 'work', num: '02', label: 'SYSTEMS' },
  { id: 'log', num: '03', label: 'LOG' },
  { id: 'signals', num: '04', label: 'ACTIVITY' },
  { id: 'contact', num: '05', label: 'SIGNAL' },
];

export default function Nav({ route, scrollToSection }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [route.name]);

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
      <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-inner container">
          <button className="brand" onClick={() => go('top')} aria-label="Back to top">
            <span className="brand-mark">
              AK<span className="brand-slash">//</span>
            </span>
            <span className="brand-text">
              <b>AAYUSH KUMAR</b>
              <small>FULL-STACK / AI ENGINEER</small>
            </span>
          </button>

          <nav className="nav-links" aria-label="Primary">
            {LINKS.map((link) => (
              <button className="nav-link" key={link.id} onClick={() => go(link.id)}>
                <span className="nav-link-num">{link.num}</span>
                {link.label}
              </button>
            ))}
          </nav>

          <div className="nav-right">
            <a className="nav-available" href={`mailto:${personalInfo.email}`}>
              <span className="dot dot-pulse" />
              AVAILABLE FOR WORK
            </a>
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
        <div className="nav-mobile-inner">
          <span className="mono muted">INDEX / 001—005</span>
          {LINKS.map((link) => (
            <button className="nav-mobile-link" key={link.id} onClick={() => go(link.id)}>
              <span className="mono sig">{link.num}</span>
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
