import { useEffect, useRef } from 'react';

/**
 * A generated, clearly-labelled PLACEHOLDER "reel" drawn on canvas.
 * Shown wherever a real video `src` has not been supplied yet, so the
 * player UI works end-to-end without pretending to be real footage.
 */
const SHOT = 3.2; // seconds per shot
const SHOTS = 4;
export const DEMO_DURATION = SHOT * SHOTS;

export default function DemoReel({ playing = true, title = 'FILMFORGE', onTime, className = '' }) {
  const canvas = useRef(null);
  const state = useRef({ t: 0, last: 0, dirty: true });
  const playingRef = useRef(playing);
  playingRef.current = playing;

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv.getContext('2d');
    let raf;
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const r = cv.getBoundingClientRect();
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.current.dirty = true;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    resize();

    // deterministic particles
    const parts = Array.from({ length: 70 }, (_, i) => ({
      x: ((i * 9301 + 49297) % 233280) / 233280,
      y: ((i * 4096 + 150889) % 714025) / 714025,
      s: 0.4 + ((i * 7) % 10) / 10,
      o: i % 4 === 0,
    }));
    const towers = Array.from({ length: 26 }, (_, i) => ({ w: 0.025 + ((i * 37) % 11) / 300, h: 0.18 + ((i * 53) % 17) / 40 }));

    const ease = (x) => 1 - Math.pow(1 - x, 3);

    const draw = (t) => {
      const shot = Math.floor(t / SHOT) % SHOTS;
      const k = (t % SHOT) / SHOT; // 0..1 inside shot
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#02040a'); g.addColorStop(1, '#0a1530');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, m = Math.min(w, h);

      const glow = (x, y, r, c, a) => {
        const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
        rg.addColorStop(0, c.replace('A', a)); rg.addColorStop(1, c.replace('A', 0));
        ctx.fillStyle = rg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
      };

      if (shot === 0) {
        // anamorphic flare sweep + sparks
        glow(cx, cy, m * 0.9, 'rgba(42,139,255,A)', 0.35);
        const sx = -w * 0.3 + ease(k) * w * 1.6;
        const lg = ctx.createLinearGradient(sx - w * 0.6, 0, sx + w * 0.6, 0);
        lg.addColorStop(0, 'rgba(108,192,255,0)'); lg.addColorStop(0.5, 'rgba(220,240,255,.95)'); lg.addColorStop(1, 'rgba(255,122,24,0)');
        ctx.fillStyle = lg; ctx.fillRect(0, cy - 1.5, w, 3);
        glow(sx, cy, m * 0.25, 'rgba(255,176,86,A)', 0.6);
        parts.forEach((p) => {
          const y = (p.y - t * 0.05 * p.s + 10) % 1;
          ctx.fillStyle = p.o ? 'rgba(255,150,60,.8)' : 'rgba(160,210,255,.5)';
          ctx.fillRect(p.x * w, y * h, p.s * 2, p.s * 2);
        });
      } else if (shot === 1) {
        // orbiting rings around a metallic core
        glow(cx, cy, m * 0.5, 'rgba(255,122,24,A)', 0.35);
        ctx.save(); ctx.translate(cx, cy);
        for (let i = 0; i < 3; i++) {
          ctx.save();
          ctx.rotate(t * (0.4 + i * 0.25) * (i % 2 ? -1 : 1) + i);
          ctx.scale(1, 0.32 + i * 0.12);
          ctx.beginPath(); ctx.arc(0, 0, m * (0.24 + i * 0.07), 0, Math.PI * 2);
          ctx.strokeStyle = i === 1 ? 'rgba(42,139,255,.9)' : 'rgba(215,224,236,.8)';
          ctx.lineWidth = i === 0 ? 6 : 2; ctx.stroke();
          ctx.restore();
        }
        const cg = ctx.createLinearGradient(-m * 0.1, -m * 0.1, m * 0.1, m * 0.1);
        cg.addColorStop(0, '#f4f7fb'); cg.addColorStop(0.5, '#6c7686'); cg.addColorStop(1, '#dfe5ee');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, m * 0.09 * (0.8 + ease(Math.min(1, k * 2)) * 0.2), 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (shot === 2) {
        // dusk skyline with slow push-in + light trails
        glow(cx * 1.3, h * 0.85, m * 0.9, 'rgba(255,122,24,A)', 0.45);
        const s = 1 + k * 0.08;
        ctx.save(); ctx.translate(cx, h); ctx.scale(s, s); ctx.translate(-cx, -h);
        let x = -20;
        towers.forEach((tw, i) => {
          const tw2 = tw.w * w, th = tw.h * h;
          ctx.fillStyle = i % 3 ? '#070d1c' : '#0c1733';
          ctx.fillRect(x, h * 0.8 - th, tw2, th);
          ctx.fillStyle = 'rgba(140,200,255,.35)';
          for (let yy = h * 0.8 - th + 8; yy < h * 0.8 - 6; yy += 12) {
            for (let xx = x + 4; xx < x + tw2 - 4; xx += 9) if ((xx * 7 + yy * 3 + i) % 5 < 1.2) ctx.fillRect(xx, yy, 3, 5);
          }
          x += tw2 + 3;
        });
        ctx.restore();
        ctx.fillStyle = '#04080f'; ctx.fillRect(0, h * 0.8, w, h * 0.2);
        for (let i = 0; i < 5; i++) {
          const y = h * (0.84 + i * 0.025);
          const off = ((t * (180 + i * 60)) % (w * 1.5)) - w * 0.25;
          const lg = ctx.createLinearGradient(off - 160, 0, off + 160, 0);
          const c = i % 2 ? '255,160,70' : '120,190,255';
          lg.addColorStop(0, `rgba(${c},0)`); lg.addColorStop(0.5, `rgba(${c},.9)`); lg.addColorStop(1, `rgba(${c},0)`);
          ctx.fillStyle = lg; ctx.fillRect(off - 160, y, 320, 2);
        }
      } else {
        // title card
        glow(cx, cy, m * 0.8, 'rgba(42,139,255,A)', 0.22);
        const a = Math.min(1, k * 3);
        ctx.globalAlpha = a;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const fs = Math.max(16, Math.min(w * 0.06, 64));
        ctx.font = `700 ${fs}px "Unbounded Variable", "Arial Black", sans-serif`;
        const tg = ctx.createLinearGradient(0, cy - fs, 0, cy + fs * 0.4);
        tg.addColorStop(0, '#ffffff'); tg.addColorStop(0.55, '#8d97a6'); tg.addColorStop(1, '#eef2f7');
        ctx.fillStyle = tg;
        ctx.fillText(title.toUpperCase(), cx, cy - fs * 0.2, w * 0.86);
        ctx.font = `500 ${Math.max(10, fs * 0.22)}px "JetBrains Mono Variable", monospace`;
        ctx.fillStyle = '#ffb056';
        ctx.fillText('DEMO PLACEHOLDER — REAL FOOTAGE COMING SOON', cx, cy + fs * 0.75, w * 0.9);
        const lw = w * 0.3 * ease(Math.min(1, k * 1.6));
        const lg = ctx.createLinearGradient(cx - lw, 0, cx + lw, 0);
        lg.addColorStop(0, 'rgba(42,139,255,0)'); lg.addColorStop(0.5, '#fff'); lg.addColorStop(1, 'rgba(255,122,24,0)');
        ctx.fillStyle = lg; ctx.fillRect(cx - lw, cy + fs * 0.42, lw * 2, 1.5);
        ctx.globalAlpha = 1;
      }

      // shot transitions: quick dip to black
      const edge = Math.min(k, 1 - k);
      if (edge < 0.06) { ctx.fillStyle = `rgba(2,4,10,${1 - edge / 0.06})`; ctx.fillRect(0, 0, w, h); }
      // vignette
      const vg = ctx.createRadialGradient(cx, cy, m * 0.3, cx, cy, Math.max(w, h) * 0.75);
      vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.65)');
      ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
    };

    const loop = (now) => {
      const s = state.current;
      if (!s.last) s.last = now;
      const dt = Math.min(0.05, (now - s.last) / 1000);
      s.last = now;
      if (playingRef.current) {
        s.t = (s.t + dt) % DEMO_DURATION;
        onTime?.(s.t);
        draw(s.t);
      } else if (s.dirty) {
        draw(s.t); // paused: redraw only after a resize
      }
      s.dirty = false;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title]);

  return <canvas ref={canvas} className={className} style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true" />;
}
