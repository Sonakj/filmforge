import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Scene from './Scene';
import Reveal, { MaskLines } from './Reveal';
import './About.css';

const pillars = ['Creative direction', 'Intelligent workflows', 'Cinematic craft', 'Sound & motion'];

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yBack = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const yFront = useTransform(scrollYProgress, [0, 1], ['22%', '-22%']);
  const rot = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  return (
    <section id="about" ref={ref} className="section about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <div className="about__visual" aria-hidden="true">
          <motion.div className="about__panel about__panel--back scene-host is-live" style={{ y: yBack }}>
            <Scene type="aperture" />
            <span className="frame-marks"><i /><i /><i /><i /></span>
          </motion.div>
          <motion.div className="about__panel about__panel--front is-live" style={{ y: yFront, rotate: rot }}>
            <Scene type="horizon" />
            <span className="about__panel-tag mono">FRAME 0001</span>
          </motion.div>
          <span className="about__vertical mono">IDEA → FRAME → IMPACT</span>
        </div>

        <div className="about__copy">
          <Reveal as="p" className="slate"><b>SC.03</b> ABOUT FILMFORGE</Reveal>
          <MaskLines id="about-title" className="h2" lines={[<span className="metal">Built for the</span>, <span className="metal">next era of</span>, <span className="heat">storytelling.</span>]} />
          <Reveal as="p" className="about__lead">
            FILMFORGE is an AI-powered creative production studio focused on creating powerful promotional films,
            brand stories, product commercials, and immersive visual experiences.
          </Reveal>
          <div className="about__cols">
            <Reveal as="p" delay={0.1}>
              We combine creative direction, intelligent production workflows, cinematic editing, 3D motion graphics,
              and sound design to help businesses communicate their value through compelling visuals.
            </Reveal>
            <Reveal as="p" delay={0.2}>
              From the first idea to the final frame, we turn concepts into impactful visual stories.
            </Reveal>
          </div>
          <ul className="about__pillars">
            {pillars.map((p, i) => <Reveal as="li" key={p} delay={0.1 + i * 0.07}>{p}</Reveal>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
