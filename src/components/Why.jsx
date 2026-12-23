import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import Reveal, { MaskLines } from './Reveal';
import { differentiators as items } from '../data/content';
import './Why.css';

const N = items.length;
const R = 150, C = 200;
const arc = (i) => {
  const gap = 3;
  const a0 = ((i * 360) / N + gap / 2 - 90) * (Math.PI / 180);
  const a1 = (((i + 1) * 360) / N - gap / 2 - 90) * (Math.PI / 180);
  return `M ${C + R * Math.cos(a0)} ${C + R * Math.sin(a0)} A ${R} ${R} 0 0 1 ${C + R * Math.cos(a1)} ${C + R * Math.sin(a1)}`;
};

/** A lens-dial: choose a differentiator and the dial rotates to focus it. */
export default function Why() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-20% 0px -20% 0px' });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % N), 4200);
    return () => clearInterval(id);
  }, [auto, inView, reduce]);

  const pick = (i) => { setActive(i); setAuto(false); };
  const rotation = -(active * 360) / N - 180 / N;

  return (
    <section ref={ref} className="section why" aria-labelledby="why-title">
      <div className="wrap why__head">
        <Reveal as="p" className="slate"><b>SC.06</b> WHY FILMFORGE</Reveal>
        <MaskLines id="why-title" className="h2" lines={[<span className="metal">Why settle for</span>, <span className="heat">ordinary?</span>]} />
      </div>

      <div className="wrap why__body">
        <div className="why__dial" aria-hidden="true">
          <motion.svg viewBox="0 0 400 400" animate={{ rotate: rotation }} transition={{ type: 'spring', stiffness: 50, damping: 16 }}>
            <defs>
              <linearGradient id="why-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#6cc0ff" /><stop offset="1" stopColor="#ff7a18" />
              </linearGradient>
            </defs>
            <circle cx={C} cy={C} r="186" fill="none" stroke="rgba(211,218,228,.12)" />
            {Array.from({ length: 96 }).map((_, i) => (
              <line key={i} x1={C} y1="6" x2={C} y2={i % 12 === 0 ? 22 : 13} stroke="rgba(211,218,228,.3)" transform={`rotate(${i * 3.75} ${C} ${C})`} />
            ))}
            {items.map((_, i) => (
              <path key={i} d={arc(i)} fill="none" strokeWidth={i === active ? 14 : 6} strokeLinecap="butt"
                stroke={i === active ? 'url(#why-g)' : 'rgba(211,218,228,.16)'} style={{ transition: 'stroke-width .5s' }} />
            ))}
            <circle cx={C} cy={C} r="118" fill="none" stroke="rgba(211,218,228,.1)" strokeDasharray="2 6" />
          </motion.svg>
          <div className="why__marker" />
          <div className="why__center">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }} transition={{ duration: 0.45 }}>
                <span className="why__num">{String(active + 1).padStart(2, '0')}</span>
                <span className="why__center-title">{items[active].title}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ul className="why__list" onPointerEnter={() => setAuto(false)}>
          {items.map((it, i) => (
            <li key={it.title} className={i === active ? 'is-active' : ''}>
              <button onClick={() => pick(i)} onFocus={() => pick(i)} aria-expanded={i === active} aria-controls={`why-p-${i}`}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="why__title">{it.title}</span>
              </button>
              <div id={`why-p-${i}`} className="why__text" hidden={i !== active}>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
