import { memo, useId } from 'react';
import './Scene.css';

/**
 * Procedural cinematic artwork (pure SVG, no image downloads).
 * Used as a stand-in visual for services, industries and demo projects
 * until real FILMFORGE stills / posters are supplied.
 *
 * Types: skyline, towers, product, aperture, rings, ascent, horizon, car,
 *        vertical, stage, filmstrip, shards, grid, chart, retail, pulse,
 *        education, hotel
 */

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 800;
const H = 500;

function Defs({ p }) {
  return (
    <defs>
      <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#03050a" />
        <stop offset=".6" stopColor="#0a1328" />
        <stop offset="1" stopColor="#101e3e" />
      </linearGradient>
      <radialGradient id={`${p}gb`} cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#3b97ff" stopOpacity=".9" />
        <stop offset=".45" stopColor="#1a5fd6" stopOpacity=".25" />
        <stop offset="1" stopColor="#0a1328" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${p}go`} cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#ffb056" stopOpacity="1" />
        <stop offset=".35" stopColor="#ff7a18" stopOpacity=".45" />
        <stop offset="1" stopColor="#ff7a18" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${p}metal`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f4f7fb" />
        <stop offset=".45" stopColor="#9aa5b5" />
        <stop offset=".55" stopColor="#5d6778" />
        <stop offset="1" stopColor="#dfe5ee" />
      </linearGradient>
      <linearGradient id={`${p}glass`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#0d2350" />
        <stop offset=".5" stopColor="#2a6fe0" stopOpacity=".85" />
        <stop offset=".52" stopColor="#bcd9ff" stopOpacity=".9" />
        <stop offset=".6" stopColor="#123274" />
        <stop offset="1" stopColor="#081430" />
      </linearGradient>
      <linearGradient id={`${p}streakB`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#6cc0ff" stopOpacity="0" />
        <stop offset=".5" stopColor="#6cc0ff" />
        <stop offset="1" stopColor="#6cc0ff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${p}streakO`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ff7a18" stopOpacity="0" />
        <stop offset=".5" stopColor="#ffb056" />
        <stop offset="1" stopColor="#ff7a18" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${p}fade`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#03050a" stopOpacity="0" />
        <stop offset="1" stopColor="#03050a" stopOpacity=".95" />
      </linearGradient>
      <filter id={`${p}blur`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <filter id={`${p}blur2`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="18" />
      </filter>
    </defs>
  );
}

const u = (p, id) => `url(#${p}${id})`;

/* ───────────── Scene painters ───────────── */
const painters = {
  skyline(p) {
    const r = rng(7);
    const towers = [];
    let x = -10;
    while (x < W + 20) {
      const w = 34 + r() * 50;
      const h = 110 + r() * 230;
      towers.push({ x, w, h });
      x += w + 4 + r() * 8;
    }
    return (
      <>
        <rect width={W} height={H} fill={u(p, 'sky')} />
        <ellipse cx="560" cy="380" rx="420" ry="120" fill={u(p, 'go')} opacity=".6" />
        <ellipse cx="160" cy="330" rx="300" ry="140" fill={u(p, 'gb')} opacity=".5" />
        {towers.map((t, i) => (
          <g key={i}>
            <rect x={t.x} y={400 - t.h} width={t.w} height={t.h} fill={i % 3 ? '#070d1c' : '#0b1430'} />
            <rect x={t.x} y={400 - t.h} width="1.5" height={t.h} fill="#6cc0ff" opacity=".35" />
            {Array.from({ length: Math.floor(t.h / 16) }).map((_, j) =>
              Array.from({ length: Math.floor(t.w / 11) }).map((__, k) => {
                const v = r();
                if (v < 0.62) return null;
                return (
                  <rect key={`${j}-${k}`} x={t.x + 4 + k * 11} y={400 - t.h + 8 + j * 16} width="5" height="7"
                    fill={v > 0.9 ? '#ffb056' : '#8ec9ff'} opacity={0.35 + r() * 0.5}
                    className={v > 0.97 ? 'sc-twinkle' : undefined} />
                );
              })
            )}
          </g>
        ))}
        <rect y="400" width={W} height="100" fill="#050a16" />
        <g opacity=".35" transform="translate(0 800) scale(1 -1)">
          {towers.map((t, i) => <rect key={i} x={t.x} y={400 - t.h * 0.35} width={t.w} height={t.h * 0.35} fill="#13254d" />)}
        </g>
        <rect y="400" width={W} height="1" fill="#ffb056" opacity=".6" />
        <rect y="400" width={W} height="100" fill={u(p, 'fade')} />
      </>
    );
  },

  towers(p) {
    return (
      <>
        <rect width={W} height={H} fill={u(p, 'sky')} />
        <ellipse cx="400" cy="120" rx="380" ry="200" fill={u(p, 'gb')} opacity=".55" />
        <polygon points="150,500 230,40 330,70 320,500" fill={u(p, 'glass')} opacity=".9" />
        <polygon points="330,500 400,0 520,30 500,500" fill={u(p, 'glass')} />
        <polygon points="500,500 560,90 660,110 690,500" fill={u(p, 'glass')} opacity=".8" />
        {Array.from({ length: 22 }).map((_, i) => (
          <line key={i} x1="330" y1={40 + i * 21} x2="510" y2={60 + i * 21} stroke="#9ec7ff" strokeOpacity=".12" />
        ))}
        <polygon points="400,0 412,0 404,500 392,500" fill="#fff" opacity=".35" className="sc-sweep" />
        <circle cx="560" cy="92" r="70" fill={u(p, 'go')} opacity=".55" />
        <rect x="0" y="300" width={W} height="200" fill={u(p, 'fade')} />
      </>
    );
  },

  product(p) {
    return (
      <>
        <rect width={W} height={H} fill="#04070e" />
        <polygon points="330,0 470,0 600,500 200,500" fill="#9ec7ff" opacity=".07" />
        <ellipse cx="400" cy="420" rx="230" ry="34" fill={u(p, 'gb')} opacity=".8" />
        <ellipse cx="400" cy="250" rx="160" ry="200" fill={u(p, 'gb')} opacity=".25" />
        <g className="sc-float">
          <rect x="345" y="130" width="110" height="280" rx="26" fill={u(p, 'metal')} />
          <rect x="345" y="130" width="110" height="280" rx="26" fill="none" stroke="#6cc0ff" strokeOpacity=".7" strokeWidth="2" />
          <rect x="362" y="140" width="10" height="250" rx="5" fill="#fff" opacity=".7" />
          <rect x="375" y="92" width="50" height="44" rx="8" fill="#ff7a18" />
          <rect x="375" y="92" width="50" height="44" rx="8" fill={u(p, 'go')} filter={u(p, 'blur')} />
          <rect x="360" y="250" width="80" height="2" fill="#03050a" opacity=".5" />
        </g>
        <rect x="345" y="420" width="110" height="60" rx="20" fill={u(p, 'metal')} opacity=".12" />
        <rect x="0" y="0" width="140" height={H} fill="#ff7a18" opacity=".05" />
      </>
    );
  },

  aperture(p) {
    const blades = Array.from({ length: 7 });
    return (
      <>
        <rect width={W} height={H} fill="#03050a" />
        <circle cx="400" cy="250" r="230" fill={u(p, 'gb')} opacity=".55" />
        <g className="sc-spin-slow" style={{ transformOrigin: '400px 250px' }}>
          <circle cx="400" cy="250" r="170" fill="none" stroke={u(p, 'metal')} strokeWidth="18" />
          {blades.map((_, i) => (
            <path key={i} d="M400 250 L400 92 A158 158 0 0 1 523 152 Z" fill={u(p, 'metal')}
              opacity={0.55 + (i % 3) * 0.12} transform={`rotate(${(i * 360) / 7} 400 250) translate(0 26)`}
              stroke="#03050a" strokeWidth="3" />
          ))}
        </g>
        <circle cx="400" cy="250" r="44" fill="#03050a" />
        <circle cx="400" cy="250" r="30" fill={u(p, 'gb')} />
        <circle cx="400" cy="250" r="10" fill="#bfe1ff" />
        {Array.from({ length: 36 }).map((_, i) => (
          <line key={i} x1="400" y1="40" x2="400" y2={i % 3 ? 52 : 62} stroke="#6cc0ff" strokeOpacity=".5"
            transform={`rotate(${i * 10} 400 250)`} />
        ))}
      </>
    );
  },

  rings(p) {
    return (
      <>
        <rect width={W} height={H} fill={u(p, 'sky')} />
        <circle cx="400" cy="250" r="120" fill={u(p, 'go')} opacity=".35" />
        <g className="sc-spin" style={{ transformOrigin: '400px 250px' }}>
          <ellipse cx="400" cy="250" rx="260" ry="70" fill="none" stroke={u(p, 'metal')} strokeWidth="10" transform="rotate(-18 400 250)" />
        </g>
        <g className="sc-spin-rev" style={{ transformOrigin: '400px 250px' }}>
          <ellipse cx="400" cy="250" rx="200" ry="120" fill="none" stroke="#2a8bff" strokeWidth="3" transform="rotate(30 400 250)" />
          <circle cx="600" cy="250" r="7" fill="#6cc0ff" transform="rotate(30 400 250)" />
        </g>
        <ellipse cx="400" cy="250" rx="150" ry="150" fill="none" stroke="#ff7a18" strokeWidth="1.5" strokeDasharray="4 10" />
        <circle cx="400" cy="250" r="56" fill={u(p, 'metal')} />
        <circle cx="384" cy="232" r="18" fill="#fff" opacity=".6" filter={u(p, 'blur')} />
      </>
    );
  },

  ascent(p) {
    return (
      <>
        <rect width={W} height={H} fill={u(p, 'sky')} />
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`v${i}`} x1={400 + (i - 6) * 30} y1="300" x2={400 + (i - 6) * 140} y2="500" stroke="#2a8bff" strokeOpacity=".25" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`h${i}`} x1="0" x2={W} y1={300 + i * i * 4.4} y2={300 + i * i * 4.4} stroke="#2a8bff" strokeOpacity=".2" />
        ))}
        <path d="M40 470 C 260 430, 420 330, 560 170 S 720 40, 790 20" fill="none" stroke="#ff7a18" strokeWidth="14" filter={u(p, 'blur')} opacity=".7" />
        <path d="M40 470 C 260 430, 420 330, 560 170 S 720 40, 790 20" fill="none" stroke="#ffd2a1" strokeWidth="3" className="sc-draw" pathLength="1" />
        <circle cx="560" cy="170" r="60" fill={u(p, 'go')} opacity=".6" />
        <rect width={W} height="300" fill="#03050a" opacity=".1" />
      </>
    );
  },

  horizon(p) {
    return (
      <>
        <linearGradient id={`${p}dusk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060b1a" />
          <stop offset=".55" stopColor="#2a1a3a" />
          <stop offset=".72" stopColor="#c2551a" />
          <stop offset=".74" stopColor="#0a1328" />
        </linearGradient>
        <rect width={W} height={H} fill={`url(#${p}dusk)`} />
        <circle cx="400" cy="362" r="92" fill="#ffb056" />
        <circle cx="400" cy="362" r="190" fill={u(p, 'go')} opacity=".8" />
        <path d="M0 330 L120 250 L210 300 L320 220 L420 300 L520 240 L640 310 L720 260 L800 300 L800 370 L0 370Z" fill="#0b1124" opacity=".85" />
        <path d="M0 350 L90 300 L180 335 L290 290 L380 345 L500 300 L600 340 L700 305 L800 340 L800 372 L0 372Z" fill="#060a16" />
        <rect y="370" width={W} height="130" fill="#071026" />
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x={400 - (80 - i * 3)} y={378 + i * 7.5} width={(80 - i * 3) * 2} height="2.4" rx="1.2"
            fill="#ffb056" opacity={0.85 - i * 0.05} className="sc-shimmer" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </>
    );
  },

  car(p) {
    return (
      <>
        <rect width={W} height={H} fill="#03050a" />
        <ellipse cx="400" cy="380" rx="420" ry="60" fill={u(p, 'gb')} opacity=".55" />
        {[300, 318, 336, 404, 422].map((y, i) => (
          <rect key={y} x="-200" y={y} width="1200" height={i % 2 ? 1.5 : 2.5}
            fill={u(p, i < 3 ? 'streakB' : 'streakO')} className="sc-streak" style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
        <g transform="translate(120 230)">
          <path d="M0 120 C 20 96, 70 86, 130 80 L 220 40 C 260 22, 340 18, 400 26 C 450 32, 500 62, 540 82 C 580 88, 600 98, 610 120 L 600 140 L 10 140 Z"
            fill="#0a1124" stroke={u(p, 'metal')} strokeWidth="2.5" />
          <path d="M150 80 L 228 48 C 268 34, 330 32, 380 38 L 420 78 Z" fill="#14254a" stroke="#6cc0ff" strokeOpacity=".5" />
          <path d="M20 108 C 160 96, 420 92, 600 108" fill="none" stroke="#e6ecf3" strokeOpacity=".8" strokeWidth="1.5" />
          <circle cx="120" cy="140" r="38" fill="#05080f" stroke="#9aa5b5" strokeWidth="5" />
          <circle cx="480" cy="140" r="38" fill="#05080f" stroke="#9aa5b5" strokeWidth="5" />
          <circle cx="120" cy="140" r="14" fill="#2a3546" />
          <circle cx="480" cy="140" r="14" fill="#2a3546" />
          <rect x="588" y="100" width="26" height="8" rx="4" fill="#bfe1ff" />
          <ellipse cx="640" cy="104" rx="90" ry="14" fill={u(p, 'gb')} />
          <rect x="0" y="106" width="16" height="7" rx="3" fill="#ff7a18" />
        </g>
        <rect y="380" width={W} height="120" fill={u(p, 'fade')} />
      </>
    );
  },

  vertical(p) {
    const phone = (x, y, w, tint, delay) => (
      <g className="sc-float" style={{ animationDelay: delay }}>
        <rect x={x} y={y} width={w} height={w * 1.78} rx="16" fill="#0a1124" stroke={u(p, 'metal')} strokeWidth="2" />
        <rect x={x + 8} y={y + 8} width={w - 16} height={w * 1.78 - 16} rx="10" fill={tint} opacity=".5" />
        <circle cx={x + w / 2} cy={y + w * 0.78} r={w * 0.22} fill={u(p, tint === '#ff7a18' ? 'go' : 'gb')} />
        <rect x={x + 16} y={y + w * 1.78 - 30} width={w - 32} height="3" rx="1.5" fill="#fff" opacity=".25" />
        <rect x={x + 16} y={y + w * 1.78 - 30} width={(w - 32) * 0.6} height="3" rx="1.5" fill="#fff" />
      </g>
    );
    return (
      <>
        <rect width={W} height={H} fill={u(p, 'sky')} />
        {phone(150, 90, 150, '#1a5fd6', '0s')}
        {phone(310, 30, 180, '#ff7a18', '.6s')}
        {phone(500, 90, 150, '#1a5fd6', '1.2s')}
      </>
    );
  },

  stage(p) {
    const r = rng(3);
    return (
      <>
        <rect width={W} height={H} fill="#03050a" />
        <polygon points="120,0 160,0 520,500 220,500" fill="#2a8bff" opacity=".22" className="sc-beam" />
        <polygon points="680,0 640,0 280,500 580,500" fill="#ff7a18" opacity=".2" className="sc-beam" style={{ animationDelay: '1.4s' }} />
        <polygon points="390,0 410,0 520,500 280,500" fill="#dfe8ff" opacity=".08" />
        <ellipse cx="400" cy="360" rx="300" ry="60" fill={u(p, 'gb')} opacity=".5" />
        <rect x="160" y="330" width="480" height="8" fill="#13254d" />
        <path d={`M0 500 ${Array.from({ length: 40 }).map((_, i) => `L${i * 21} ${440 + r() * 26} `).join('')} L800 500Z`} fill="#02040a" />
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={i} cx={r() * W} cy={r() * 300} r={r() * 1.6 + .4} fill="#fff" opacity={r() * .5} />
        ))}
      </>
    );
  },

  filmstrip(p) {
    return (
      <>
        <rect width={W} height={H} fill={u(p, 'sky')} />
        <ellipse cx="200" cy="250" rx="300" ry="200" fill={u(p, 'gb')} opacity=".4" />
        <ellipse cx="640" cy="200" rx="200" ry="160" fill={u(p, 'go')} opacity=".35" />
        <g transform="rotate(-12 400 250)">
          <rect x="-50" y="170" width="900" height="160" fill="#0b1328" stroke={u(p, 'metal')} strokeWidth="2" />
          <g className="sc-strip">
            {Array.from({ length: 30 }).map((_, i) => (
              <g key={i}>
                <rect x={-60 + i * 32} y="180" width="18" height="14" rx="2" fill="#03050a" />
                <rect x={-60 + i * 32} y="306" width="18" height="14" rx="2" fill="#03050a" />
              </g>
            ))}
          </g>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={-20 + i * 180} y="204" width="160" height="92" fill={i % 2 ? '#1a5fd6' : '#c2551a'} opacity={0.25 + (i % 3) * 0.15} />
          ))}
        </g>
      </>
    );
  },

  shards(p) {
    const r = rng(11);
    return (
      <>
        <rect width={W} height={H} fill="#03050a" />
        <circle cx="400" cy="250" r="200" fill={u(p, 'gb')} opacity=".5" />
        <circle cx="400" cy="250" r="90" fill={u(p, 'go')} className="sc-pulse" />
        {Array.from({ length: 18 }).map((_, i) => {
          const a = (i / 18) * Math.PI * 2;
          const d = 110 + r() * 120;
          const x = 400 + Math.cos(a) * d;
          const y = 250 + Math.sin(a) * d * 0.7;
          const s = 14 + r() * 26;
          return (
            <polygon key={i} points={`${x},${y - s} ${x + s * 0.6},${y + s * 0.4} ${x - s * 0.5},${y + s * 0.6}`}
              fill={u(p, 'metal')} opacity={0.5 + r() * 0.5} transform={`rotate(${r() * 360} ${x} ${y})`} />
          );
        })}
        <rect x="0" y="249" width={W} height="2" fill={u(p, 'streakO')} />
        <rect x="200" y="249" width="400" height="2" fill="#fff" opacity=".8" filter={u(p, 'blur')} />
      </>
    );
  },

  grid(p) {
    const r = rng(5);
    const nodes = Array.from({ length: 16 }).map(() => [80 + r() * 640, 60 + r() * 380]);
    return (
      <>
        <rect width={W} height={H} fill={u(p, 'sky')} />
        {Array.from({ length: 21 }).map((_, i) => (
          <line key={`a${i}`} x1={i * 40} y1="0" x2={i * 40} y2={H} stroke="#2a8bff" strokeOpacity=".08" />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`b${i}`} x1="0" y1={i * 40} x2={W} y2={i * 40} stroke="#2a8bff" strokeOpacity=".08" />
        ))}
        {nodes.map(([x, y], i) => nodes.slice(i + 1, i + 3).map(([x2, y2], j) => (
          <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#6cc0ff" strokeOpacity=".35" />
        )))}
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i % 5 === 0 ? 7 : 3.5} fill={i % 5 === 0 ? '#ff7a18' : '#6cc0ff'} className={i % 4 === 0 ? 'sc-twinkle' : undefined} />
            {i % 5 === 0 && <circle cx={x} cy={y} r="26" fill={u(p, 'go')} opacity=".6" />}
          </g>
        ))}
      </>
    );
  },

  chart(p) {
    const r = rng(9);
    let y = 360;
    const bars = Array.from({ length: 18 }).map((_, i) => {
      y -= 6 + r() * 18 - 7;
      const h = 30 + r() * 50;
      return { x: 60 + i * 38, y, h, up: r() > 0.3 };
    });
    return (
      <>
        <rect width={W} height={H} fill={u(p, 'sky')} />
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={i} x1="0" x2={W} y1={80 + i * 70} y2={80 + i * 70} stroke="#9aa5b5" strokeOpacity=".08" />
        ))}
        {bars.map((b, i) => (
          <g key={i}>
            <line x1={b.x + 8} x2={b.x + 8} y1={b.y - b.h * 0.7} y2={b.y + b.h * 0.7} stroke="#9aa5b5" strokeOpacity=".5" />
            <rect x={b.x} y={b.y - b.h / 2} width="16" height={b.h} fill={b.up ? '#2a8bff' : '#ff7a18'} opacity=".85" />
          </g>
        ))}
        <polyline points={bars.map((b) => `${b.x + 8},${b.y - 40}`).join(' ')} fill="none" stroke="#ffd2a1" strokeWidth="2.5" className="sc-draw" pathLength="1" />
        <circle cx={bars.at(-1).x + 8} cy={bars.at(-1).y - 40} r="50" fill={u(p, 'go')} opacity=".6" />
      </>
    );
  },

  retail(p) {
    return (
      <>
        <rect width={W} height={H} fill="#04070e" />
        <polygon points="250,0 300,0 380,500 140,500" fill="#dfe8ff" opacity=".05" />
        <polygon points="500,0 550,0 680,500 420,500" fill="#dfe8ff" opacity=".05" />
        <ellipse cx="400" cy="420" rx="360" ry="40" fill={u(p, 'gb')} opacity=".6" />
        <g className="sc-float">
          <polygon points="190,250 270,220 350,250 270,280" fill="#dfe5ee" />
          <polygon points="190,250 270,280 270,390 190,360" fill="#7d8899" />
          <polygon points="350,250 270,280 270,390 350,360" fill="#aab4c2" />
        </g>
        <g className="sc-float" style={{ animationDelay: '.8s' }}>
          <rect x="420" y="190" width="120" height="200" rx="6" fill="#ff7a18" />
          <rect x="420" y="190" width="30" height="200" fill="#fff" opacity=".25" />
          <rect x="450" y="160" width="60" height="30" rx="12" fill="none" stroke="#dfe5ee" strokeWidth="6" />
        </g>
        <g className="sc-float" style={{ animationDelay: '1.6s' }}>
          <circle cx="630" cy="330" r="56" fill={u(p, 'metal')} />
          <circle cx="612" cy="312" r="16" fill="#fff" opacity=".6" filter={u(p, 'blur')} />
        </g>
        <rect y="400" width={W} height="2" fill="#2a8bff" opacity=".5" />
      </>
    );
  },

  pulse(p) {
    const d = 'M0 260 L240 260 L270 260 L290 200 L315 330 L345 140 L372 300 L392 260 L800 260';
    return (
      <>
        <rect width={W} height={H} fill={u(p, 'sky')} />
        <circle cx="345" cy="220" r="160" fill={u(p, 'gb')} opacity=".5" />
        {Array.from({ length: 21 }).map((_, i) => (
          <line key={i} x1={i * 40} y1="0" x2={i * 40} y2={H} stroke="#6cc0ff" strokeOpacity=".06" />
        ))}
        <path d={d} fill="none" stroke="#2a8bff" strokeWidth="10" filter={u(p, 'blur')} />
        <path d={d} fill="none" stroke="#e8f4ff" strokeWidth="2.5" className="sc-draw" pathLength="1" />
        <rect x="600" y="140" width="22" height="70" fill="#ff7a18" opacity=".85" />
        <rect x="576" y="164" width="70" height="22" fill="#ff7a18" opacity=".85" />
      </>
    );
  },

  education(p) {
    return (
      <>
        <rect width={W} height={H} fill="#03050a" />
        <rect x="250" y="60" width="300" height="160" fill="#13254d" />
        <rect x="250" y="60" width="300" height="160" fill={u(p, 'gb')} />
        <rect x="280" y="96" width="140" height="8" fill="#dfe5ee" opacity=".8" />
        <rect x="280" y="116" width="200" height="5" fill="#dfe5ee" opacity=".4" />
        <rect x="280" y="130" width="170" height="5" fill="#dfe5ee" opacity=".4" />
        <circle cx="490" cy="170" r="22" fill="#ff7a18" />
        <polygon points="250,60 550,60 800,0 0,0" fill="#dfe8ff" opacity=".04" />
        {Array.from({ length: 7 }).map((_, i) => (
          <path key={i} d={`M${60 - i * 40} ${280 + i * 34} Q 400 ${250 + i * 30} ${740 + i * 40} ${280 + i * 34}`}
            fill="none" stroke={u(p, 'metal')} strokeOpacity={0.55 - i * 0.05} strokeWidth="5" />
        ))}
      </>
    );
  },

  hotel(p) {
    const r = rng(21);
    return (
      <>
        <rect width={W} height={H} fill={u(p, 'sky')} />
        <ellipse cx="400" cy="500" rx="500" ry="200" fill={u(p, 'go')} opacity=".35" />
        <rect x="140" y="60" width="520" height="440" fill="#070d1c" />
        {Array.from({ length: 6 }).map((_, row) =>
          Array.from({ length: 7 }).map((__, col) => {
            const v = r();
            return (
              <g key={`${row}-${col}`}>
                <path d={`M${168 + col * 70} ${150 + row * 56} v-26 a 20 20 0 0 1 40 0 v26z`}
                  fill={v > 0.4 ? '#ffb056' : '#13254d'} opacity={v > 0.4 ? 0.35 + v * 0.5 : 1} />
              </g>
            );
          })
        )}
        <rect x="140" y="60" width="520" height="6" fill={u(p, 'metal')} />
        <rect x="360" y="420" width="80" height="80" fill="#ffb056" opacity=".8" />
        <rect y="440" width={W} height="60" fill={u(p, 'fade')} />
      </>
    );
  },
};

function Scene({ type = 'aperture', className = '', label }) {
  const p = useId().replace(/:/g, '') + '-';
  const paint = painters[type] || painters.aperture;
  return (
    <svg
      className={`scene ${className}`}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <Defs p={p} />
      {paint(p)}
    </svg>
  );
}

export default memo(Scene);
