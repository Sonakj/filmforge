import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import Magnetic from './Magnetic';
import { nav } from '../data/content';
import { site } from '../config/site';
import { handleAnchor, startScroll, stopScroll } from '../lib/scroll';
import './Nav.css';

export default function Nav({ ready }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setScrolled(y > 40);
      setHidden(y > 500 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    nav.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    stopScroll();
    document.body.style.overflow = 'hidden';
    const key = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', key);
    return () => { startScroll(); document.body.style.overflow = ''; removeEventListener('keydown', key); };
  }, [open]);

  const go = (e) => { setOpen(false); handleAnchor(e); };

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''}`}
        initial={{ y: -30, opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
      >
        <div className="nav__inner wrap">
          <a href="#home" onClick={go} className="nav__brand" aria-label="FILMFORGE — back to top"><Logo /></a>

          <nav className="nav__links" aria-label="Primary">
            {nav.slice(1, -1).map(({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={go} aria-label={label} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'true' : undefined}>
                <span className="nav__label"><span className="nav__label-in" data-text={label}>{label}</span></span>
              </a>
            ))}
          </nav>

          <div className="nav__end">
            <Magnetic strength={0.25}>
              <a href="#contact" onClick={go} className="nav__cta">Start a project <ArrowUpRight size={16} /></a>
            </Magnetic>
            <button className={`nav__burger ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)}
              aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
              <span /><span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="mmenu" role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            <nav className="mmenu__links wrap" aria-label="Mobile">
              {nav.map(({ id, label }, i) => (
                <motion.a key={id} href={`#${id}`} onClick={go}
                  initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  <span className="mono">0{i + 1}</span>{label}
                </motion.a>
              ))}
            </nav>
            <div className="mmenu__foot wrap mono">
              <span>{site.brand.tagline}</span>
              <span>{site.contact.person}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
