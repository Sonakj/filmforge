import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Play } from 'lucide-react';
import Magnetic from './Magnetic';
import Sparks from './Sparks';
import { site } from '../config/site';
import { handleAnchor } from '../lib/scroll';
import './Hero.css';

const ease = [0.22, 1, 0.36, 1];

function Timecode({ run }) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    const id = setInterval(() => setT((performance.now() - start) / 1000), 1000 / 24);
    return () => clearInterval(id);
  }, [run]);
  const p = (n) => String(Math.floor(n)).padStart(2, '0');
  return <span>{`${p(t / 3600)}:${p((t / 60) % 60)}:${p(t % 60)}:${p((t % 1) * 24)}`}</span>;
}

export default function Hero({ ready }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const yEmblem = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const scaleEmblem = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  // pointer parallax / 3D tilt
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 60, damping: 18 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 60, damping: 18 });
  const bgx = useSpring(useTransform(mx, [-1, 1], [-24, 24]), { stiffness: 40, damping: 20 });
  const bgy = useSpring(useTransform(my, [-1, 1], [-16, 16]), { stiffness: 40, damping: 20 });
  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    mx.set((e.clientX / innerWidth) * 2 - 1);
    my.set((e.clientY / innerHeight) * 2 - 1);
  };

  const line = (content, i, cls = '') => (
    <span className="hero__line">
      <motion.span className={`hero__line-in ${cls}`} initial={{ y: '115%', rotate: 3 }}
        animate={ready ? { y: '0%', rotate: 0 } : {}} transition={{ duration: 1.3, ease, delay: 0.35 + i * 0.12 }}>
        {content}
      </motion.span>
    </span>
  );

  return (
    <section id="home" ref={ref} className="hero" onPointerMove={onMove} aria-labelledby="hero-title">
      <motion.div className="hero__bg" style={{ x: bgx, y: bgy }} aria-hidden="true">
        <div className="hero__wash hero__wash--blue" />
        <div className="hero__wash hero__wash--orange" />
        <div className="hero__grid" />
      </motion.div>
      <Sparks className="hero__sparks" />
      <div className="hero__streak hero__streak--a" aria-hidden="true" />
      <div className="hero__streak hero__streak--b" aria-hidden="true" />
      <div className="hero__horizon" aria-hidden="true" />

      {/* Centerpiece: the original FILMFORGE emblem, staged in 3D */}
      <motion.div className="hero__emblem-wrap" style={{ y: yEmblem, scale: scaleEmblem }} aria-hidden="true">
        <motion.div className="hero__emblem-3d" style={{ rotateX: rx, rotateY: ry }}
          initial={{ opacity: 0, scale: 0.86, filter: 'blur(20px)' }}
          animate={ready ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 2, ease, delay: 0.15 }}>
          <div className="hero__orbit hero__orbit--1" />
          <div className="hero__orbit hero__orbit--2" />
          <div className="hero__core-glow" />
          <img className="hero__emblem" src={site.brand.emblem} alt="" width="900" height="545" fetchPriority="high" />
          <img className="hero__emblem hero__emblem--reflect" src={site.brand.emblem} alt="" width="900" height="545" />
        </motion.div>
      </motion.div>

      <motion.div className="hero__content wrap" style={{ y: yText, opacity: fade }}>
        <motion.p className="slate" initial={{ opacity: 0, x: -20 }} animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease, delay: 0.2 }}>
          <b>SC.01</b> AI-POWERED FILM PRODUCTION
        </motion.p>

        <h1 id="hero-title" className="hero__title">
          {line(<span className="metal">We don't just</span>, 0)}
          {line(<span className="metal">make videos.</span>, 1)}
          {line(<><span className="outline">We create</span> <span className="heat">impact.</span></>, 2)}
        </h1>

        <motion.p className="hero__sub" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease, delay: 0.95 }}>
          Transforming brands into unforgettable visual experiences through AI-powered filmmaking,
          cinematic storytelling, and next-generation motion design.
        </motion.p>

        <motion.div className="hero__ctas" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease, delay: 1.1 }}>
          <Magnetic>
            <a href="#work" onClick={handleAnchor} className="btn btn--primary">
              <Play size={16} fill="currentColor" /> Explore our work
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" onClick={handleAnchor} className="btn">Start a project <ArrowRight size={16} /></a>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div className="hero__meta wrap mono" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.4 }} aria-hidden="true">
        <span className="hero__rec"><i /> REC <Timecode run={ready && !reduce} /></span>
        <a href="#showreel" onClick={handleAnchor} className="hero__scroll" tabIndex={-1}>
          <ArrowDown size={14} /> Scroll
        </a>
        <span className="hero__fmt">{site.brand.tagline}</span>
      </motion.div>
    </section>
  );
}
