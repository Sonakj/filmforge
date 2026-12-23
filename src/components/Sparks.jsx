import { useEffect, useRef } from 'react';

/** Lightweight rising "forge" embers. Pauses off-screen / hidden tab; off for reduced motion. */
export default function Sparks({ count = 46, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = ref.current, ctx = cv.getContext('2d');
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, raf = 0, visible = true;
    const n = innerWidth < 700 ? Math.round(count * 0.5) : count;
    const ps = Array.from({ length: n }, () => spawn(true));
    function spawn(initial) {
      return {
        x: Math.random(), y: initial ? Math.random() : 1.05,
        v: 0.0006 + Math.random() * 0.0016, drift: (Math.random() - 0.5) * 0.0006,
        r: 0.6 + Math.random() * 1.6, blue: Math.random() < 0.22, life: Math.random() * Math.PI * 2,
      };
    }
    const resize = () => {
      const r = cv.getBoundingClientRect(); w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize); ro.observe(cv); resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(tick); });
    io.observe(cv);
    function tick() {
      raf = 0;
      if (!visible || document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.y -= p.v; p.x += p.drift + Math.sin(p.life) * 0.0003; p.life += 0.02;
        if (p.y < -0.05) ps[i] = spawn(false);
        const a = Math.min(1, (1 - p.y) * 1.4) * (0.5 + Math.sin(p.life * 2) * 0.3);
        const x = p.x * w, y = p.y * h;
        ctx.fillStyle = p.blue ? `rgba(108,192,255,${a * 0.7})` : `rgba(255,${130 + Math.round(p.r * 20)},40,${a})`;
        ctx.beginPath(); ctx.arc(x, y, p.r, 0, 6.283); ctx.fill();
        if (p.r > 1.6) { ctx.fillStyle = p.blue ? `rgba(108,192,255,${a * 0.12})` : `rgba(255,140,40,${a * 0.14})`; ctx.beginPath(); ctx.arc(x, y, p.r * 5, 0, 6.283); ctx.fill(); }
      }
      raf = requestAnimationFrame(tick);
    }
    const vis = () => { if (!document.hidden && !raf) raf = requestAnimationFrame(tick); };
    document.addEventListener('visibilitychange', vis);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, [count]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
