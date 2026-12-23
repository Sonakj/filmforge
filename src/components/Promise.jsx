import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Magnetic from './Magnetic';
import Sparks from './Sparks';
import Reveal, { MaskLines } from './Reveal';
import { handleAnchor } from '../lib/scroll';
import './Promise.css';

export default function CreativePromise() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const beam = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);
  const width = useTransform(scrollYProgress, [0, 0.5], ['20%', '100%']);

  return (
    <section ref={ref} className="promise" aria-labelledby="promise-title">
      <motion.div className="promise__beam" style={{ opacity: beam }} aria-hidden="true" />
      <Sparks className="promise__sparks" count={36} />
      <div className="wrap promise__inner">
        <Reveal as="p" className="slate promise__slate"><b>SC.09</b> OUR CREATIVE PROMISE</Reveal>
        <MaskLines id="promise-title" className="promise__title" lines={[
          <span className="metal">Your brand has a story.</span>,
          <span className="heat">Let's make it unforgettable.</span>,
        ]} />
        <motion.span className="promise__line" style={{ width }} aria-hidden="true" />
        <Reveal as="p" className="promise__sub">
          Every brand deserves visuals that capture attention, communicate value, and leave a lasting impression.
        </Reveal>
        <Reveal delay={0.15}>
          <Magnetic>
            <a href="#contact" onClick={handleAnchor} className="btn btn--primary promise__cta">
              Let's create something great. <ArrowRight size={16} />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
