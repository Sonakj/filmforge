import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Reveal, { MaskLines } from './Reveal';
import { process } from '../data/content';
import './Process.css';

export default function Process() {
  const track = useRef(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="wrap process__grid">
        <div className="process__intro">
          <Reveal as="p" className="slate"><b>SC.07</b> OUR CREATIVE PROCESS</Reveal>
          <MaskLines id="process-title" className="h2" lines={[<span className="metal">From first idea</span>, <span className="metal">to <span className="heat">final frame.</span></span>]} />
          <Reveal as="p" className="lede process__lede">
            A clear, collaborative path from brief to delivery — so you always know what is happening, what comes next
            and when your film will be ready.
          </Reveal>
        </div>

        <ol ref={track} className="process__track">
          <span className="process__rail" aria-hidden="true">
            <motion.span className="process__rail-fill" style={{ scaleY: fill }} />
          </span>
          {process.map((s, i) => (
            <motion.li key={s.n} className="step"
              initial={{ opacity: 0.25 }} whileInView={{ opacity: 1 }} viewport={{ margin: '-40% 0px -40% 0px' }}
              transition={{ duration: 0.5 }}>
              <span className="step__node" aria-hidden="true" />
              <span className="step__n" aria-hidden="true">{s.n}</span>
              <div className="step__body">
                <motion.h3 className="step__title" initial={{ x: 30, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, margin: '-20% 0px' }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
                  <span className="sr-only">Step {s.n}: </span>{s.title}
                </motion.h3>
                <p className="step__text">{s.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
