import { useEffect, useRef } from 'react';
import { useMedia } from '../lib/useMedia';
import './Cursor.css';

/** Custom cursor (desktop fine pointers only). Pure DOM transforms — no React re-renders. */
export default function Cursor() {
  const fine = useMedia('(hover: hover) and (pointer: fine)');
  const reduce = useMedia('(prefers-reduced-motion: reduce)');
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  const enabled = fine && !reduce;

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-cursor');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, raf;
    const move = (e) => {
      mx = e.clientX; my = e.clientY;
      dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      ring.current.classList.add('is-visible');
      dot.current.classList.add('is-visible');
    };
    const tick = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    const over = (e) => {
      const t = e.target.closest('[data-cursor], a, button, [role="button"], select, label');
      const isField = e.target.closest('input, textarea');
      ring.current.classList.toggle('is-hover', !!t && !isField);
      ring.current.classList.toggle('is-field', !!isField);
      const text = t?.getAttribute?.('data-cursor') || '';
      label.current.textContent = text;
      ring.current.classList.toggle('has-label', !!text);
    };
    const leave = () => { ring.current.classList.remove('is-visible'); dot.current.classList.remove('is-visible'); };
    const down = () => ring.current.classList.add('is-down');
    const up = () => ring.current.classList.remove('is-down');
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerleave', leave);
    addEventListener('pointerdown', down);
    addEventListener('pointerup', up);
    raf = requestAnimationFrame(tick);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
      removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      removeEventListener('pointerdown', down);
      removeEventListener('pointerup', up);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true"><span ref={label} /></div>
    </>
  );
}
