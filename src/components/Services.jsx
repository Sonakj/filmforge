import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Scene from './Scene';
import Reveal, { MaskLines } from './Reveal';
import { services } from '../data/content';
import { handleAnchor } from '../lib/scroll';
import './Services.css';

/**
 * Editorial service index: a sticky "monitor" previews each service with its own
 * artwork; every row has a distinct visual, accent and tag set.
 */
export default function Services() {
  const [active, setActive] = useState(0);
  const s = services[active];

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="wrap services__head">
        <div>
          <Reveal as="p" className="slate"><b>SC.04</b> OUR SERVICES</Reveal>
          <MaskLines id="services-title" className="h2" lines={[<span className="metal">Twelve ways</span>, <span className="metal">to make an <span className="heat">impact.</span></span>]} />
        </div>
        <Reveal as="p" className="lede">
          From brand films to cinematic logo reveals — every format is directed for your audience, your objective
          and the screen it will live on.
        </Reveal>
      </div>

      <div className="wrap services__body">
        <div className="services__monitor" aria-hidden="true">
          <div className="services__screen is-live">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={active} className="services__scene"
                initial={{ clipPath: 'inset(0 0 0 100%)', scale: 1.12 }} animate={{ clipPath: 'inset(0 0 0 0%)', scale: 1 }}
                exit={{ opacity: 0.4 }} transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}>
                <Scene type={s.scene} />
              </motion.div>
            </AnimatePresence>
            <span className="frame-marks"><i /><i /><i /><i /></span>
            <div className="services__screen-hud mono">
              <span>SVC {String(active + 1).padStart(2, '0')} / 12</span>
              <span className="services__live"><i />PREVIEW</span>
            </div>
          </div>
          <div className="services__caption">
            <span className="services__caption-title">{s.title}</span>
            <span className="services__tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</span>
          </div>
        </div>

        <ol className="services__list">
          {services.map((item, i) => (
            <li key={item.title} className={`svc ${i === active ? 'is-active' : ''}`}
              onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <a href="#contact" onClick={handleAnchor} className="svc__link scene-host"
                aria-label={`${item.title} — ${item.text} Enquire about this service`}>
                <span className="svc__num mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="svc__main">
                  <span className="svc__title">{item.title}</span>
                  <span className="svc__text">{item.text}</span>
                </span>
                <span className="svc__thumb" aria-hidden="true"><Scene type={item.scene} /></span>
                <ArrowUpRight className="svc__arrow" size={22} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
