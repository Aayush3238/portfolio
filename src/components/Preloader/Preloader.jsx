import { useEffect, useRef, useState } from 'react';
import './Preloader.css';

const DURATION = 1050;
const FADE = 700;

export default function Preloader({ onEnter }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const entered = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const finish = () => {
      if (entered.current) return;
      entered.current = true;
      setLeaving(true);
      onEnter?.();
      document.body.style.overflow = '';
      window.setTimeout(() => setGone(true), reduce ? 0 : FADE);
    };

    if (reduce) {
      setCount(100);
      finish();
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    const start = performance.now();
    let frame = 0;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(finish, 240);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = '';
    };
  }, [onEnter]);

  if (gone) return null;

  return (
    <div className={`preloader ${leaving ? 'is-leaving' : ''}`} aria-hidden="true">
      <div className="preloader-inner">
        <span className="preloader-mark">
          A<em>K</em>
        </span>

        <div className="preloader-row">
          <span className="mono preloader-label">Portfolio — ed. 2026</span>
          <span className="preloader-bar">
            <span className="preloader-fill" style={{ transform: `scaleX(${count / 100})` }} />
          </span>
          <span className="mono preloader-num">{String(count).padStart(3, '0')}</span>
        </div>
      </div>
    </div>
  );
}
