import Lenis from 'lenis';

let lenis = null;

/** Start smooth scrolling (skipped for reduced-motion and touch-first devices). */
export function initSmoothScroll() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  if (reduce || coarse || lenis) return () => {};
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  let id;
  const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
  id = requestAnimationFrame(raf);
  return () => { cancelAnimationFrame(id); lenis.destroy(); lenis = null; };
}

export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

/** Scroll to a section id, offsetting for the fixed navigation. Moves focus for keyboard users. */
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = id === 'home' ? 0 : -72;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
  else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: reduce ? 'auto' : 'smooth' });
  }
  try { history.replaceState(null, '', id === 'home' ? location.pathname + location.search : `#${id}`); } catch { /* sandboxed */ }
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}

/** onClick handler for in-page anchor links. */
export function handleAnchor(e) {
  const href = e.currentTarget.getAttribute('href') || '';
  if (!href.startsWith('#')) return;
  e.preventDefault();
  scrollToId(href.slice(1) || 'home');
}
