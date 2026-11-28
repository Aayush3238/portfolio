import { useEffect, useRef, useState } from 'react';

const placeholder = (value) => value.replace(/\d/g, '0');

export default function Counter({ value, run = true, duration = 1150 }) {
  const [display, setDisplay] = useState(() => (run ? value : placeholder(value)));
  const frame = useRef(0);

  useEffect(() => {
    if (!run) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = Number.parseFloat(value);
    const decimals = value.split('.')[1]?.length ?? 0;

    if (reduce || Number.isNaN(target)) {
      setDisplay(value);
      return undefined;
    }

    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      setDisplay(decimals ? current.toFixed(decimals) : String(Math.round(current)));
      if (t < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [run, value, duration]);

  return <>{display}</>;
}
