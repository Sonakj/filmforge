import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import DemoReel from './DemoReel';
import Reveal, { MaskLines } from './Reveal';
import { site } from '../config/site';
import { capabilities } from '../data/content';
import './Showreel.css';

export default function Showreel({ onPlay }) {
  const sec = useRef(null);
  const frame = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(frame, { margin: '0px 0px -10% 0px' });
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'center center'] });
  const clip = useTransform(scrollYProgress, [0, 1], ['inset(14% 9% 14% 9%)', 'inset(0% 0% 0% 0%)']);
  const isDemo = !site.showreel.src;

  const play = () => onPlay({
    title: 'FILMFORGE Showreel', categoryLabel: isDemo ? 'SHOWREEL · PLACEHOLDER' : 'SHOWREEL',
    video: site.showreel.src, poster: site.showreel.poster,
    summary: isDemo ? 'This is a generated placeholder. Add your showreel file in src/config/site.js → showreel.src.' : '',
  });

  return (
    <section id="showreel" ref={sec} className="section showreel" aria-labelledby="showreel-title">
      <div className="wrap showreel__head">
        <Reveal as="p" className="slate"><b>SC.02</b> SHOWREEL</Reveal>
        <MaskLines id="showreel-title" className="h2" lines={[<span className="metal">The art of</span>, <span className="metal">making an <span className="heat">impact.</span></span>]} />
      </div>

      <div className="wrap">
        <motion.div ref={frame} className="showreel__frame scene-host" style={reduce ? undefined : { clipPath: clip }}>
          <button className="showreel__hit" onClick={play} data-cursor="PLAY" aria-label="Play the FILMFORGE showreel">
            <div className="showreel__preview" aria-hidden="true">
              {site.showreel.poster
                ? <img src={site.showreel.poster} alt="" loading="lazy" />
                : <DemoReel playing={inView && !reduce} title="FILMFORGE" />}
            </div>
            <span className="showreel__letterbox showreel__letterbox--t" aria-hidden="true" />
            <span className="showreel__letterbox showreel__letterbox--b" aria-hidden="true" />
            <span className="frame-marks" aria-hidden="true"><i /><i /><i /><i /></span>

            <span className="showreel__play" aria-hidden="true">
              <svg viewBox="0 0 200 200" className="showreel__ring">
                <defs><path id="sr-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
                <text><textPath href="#sr-circle">PLAY SHOWREEL · PLAY SHOWREEL · PLAY SHOWREEL · </textPath></text>
              </svg>
              <span className="showreel__core">
                <svg viewBox="0 0 24 24" width="30" height="30"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
              </span>
            </span>

            <span className="showreel__hud mono" aria-hidden="true">
              <span>FF—REEL 2026</span>
              <span>4K · 24 FPS · 2.39:1</span>
            </span>
            {isDemo && <span className="showreel__badge demo-badge">Placeholder preview — showreel coming soon</span>}
          </button>
        </motion.div>
      </div>

      <div className="wrap showreel__info">
        <Reveal as="p" className="showreel__desc">
          Every FILMFORGE film is directed with a filmmaker's eye and engineered with next-generation tools.
          We blend creative direction, AI-assisted production, cinematic editing, dimensional motion design
          and original sound into visuals built to stop the scroll — and stay in the mind.
        </Reveal>
        <ul className="showreel__caps">
          {capabilities.map((c, i) => (
            <Reveal as="li" key={c} delay={i * 0.06}><span className="mono">0{i + 1}</span>{c}</Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
