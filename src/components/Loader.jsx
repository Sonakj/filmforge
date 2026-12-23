import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { site } from '../config/site';
import './Loader.css';

/**
 * Opening sequence: film-leader countdown → the real FILMFORGE logo with a
 * light sweep → letterbox bars part to reveal the hero.
 * Shortened on repeat visits in the same session and for reduced motion.
 */
export default function Loader({ onDone }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState('count'); // count → logo → open → done
  const [n, setN] = useState(3);
  const repeat = (() => { try { return sessionStorage.getItem('ff-intro') === '1'; } catch { return false; } })();

  useEffect(() => {
    document.body.classList.add('is-loading');
    const quick = reduce || repeat;
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const assets = Promise.race([
      Promise.all([document.fonts?.ready, new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = site.brand.logo; })]),
      new Promise((r) => setTimeout(r, quick ? 400 : 2500)),
    ]);

    if (quick) {
      setPhase('logo');
      assets.then(() => at(reduce ? 300 : 700, () => setPhase('open')));
    } else {
      at(420, () => setN(2));
      at(840, () => setN(1));
      at(1260, () => setPhase('logo'));
      assets.then(() => at(2400, () => setPhase('open')));
    }
    return () => timers.forEach(clearTimeout);
  }, [reduce, repeat]);

  useEffect(() => {
    if (phase !== 'open') return;
    try { sessionStorage.setItem('ff-intro', '1'); } catch { /* storage unavailable */ }
    document.body.classList.remove('is-loading');
    onDone?.();
    const t = setTimeout(() => setPhase('done'), reduce ? 300 : 1300);
    return () => clearTimeout(t);
  }, [phase, onDone, reduce]);

  if (phase === 'done') return null;
  const open = phase === 'open';
  const ease = [0.76, 0, 0.24, 1];

  return (
    <div className={`loader ${open ? 'is-open' : ''}`} role="status" aria-label="Loading FILMFORGE">
      <motion.div className="loader__bar loader__bar--top" animate={{ y: open ? '-100%' : '0%' }} transition={{ duration: reduce ? 0.2 : 1.1, ease }} />
      <motion.div className="loader__bar loader__bar--bottom" animate={{ y: open ? '100%' : '0%' }} transition={{ duration: reduce ? 0.2 : 1.1, ease }} />

      <AnimatePresence mode="wait">
        {phase === 'count' && (
          <motion.div key="count" className="loader__leader" exit={{ opacity: 0, scale: 1.15 }} transition={{ duration: 0.25 }}>
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="88" className="loader__ring" />
              <circle cx="100" cy="100" r="70" className="loader__ring loader__ring--in" />
              <line x1="100" y1="0" x2="100" y2="200" className="loader__cross" />
              <line x1="0" y1="100" x2="200" y2="100" className="loader__cross" />
              <circle key={n} cx="100" cy="100" r="44" className="loader__sweep" pathLength="1" />
            </svg>
            <motion.span key={n} className="loader__num" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.18 }}>
              {n}
            </motion.span>
          </motion.div>
        )}
        {phase !== 'count' && (
          <motion.div key="logo" className="loader__logo"
            initial={{ opacity: 0, scale: 1.08, filter: 'blur(14px)' }}
            animate={{ opacity: open ? 0 : 1, scale: open ? 0.96 : 1, filter: 'blur(0px)' }}
            transition={{ duration: open ? 0.5 : 1.1, ease: [0.22, 1, 0.36, 1] }}>
            <img src={site.brand.logo} alt="FILMFORGE — Made to make an impact." width="1672" height="941" />
            <span className="loader__shine" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="loader__meta mono" aria-hidden="true">
        <span>FILMFORGE STUDIO</span><span>REEL 01 · 24 FPS · 2.39:1</span>
      </div>
    </div>
  );
}
