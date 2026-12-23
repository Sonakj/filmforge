import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Play } from 'lucide-react';
import Scene from './Scene';
import Reveal, { MaskLines } from './Reveal';
import { categories, projects } from '../data/projects';
import './Portfolio.css';

const labelOf = (key) => categories.find((c) => c.key === key)?.label ?? key;

export default function Portfolio({ onPlay }) {
  const [filter, setFilter] = useState('all');
  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)), [filter]);
  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c.key, c.key === 'all' ? projects.length : projects.filter((p) => p.category === c.key).length])), []);
  const anyDemo = projects.some((p) => p.demo);

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="wrap work__head">
        <div>
          <Reveal as="p" className="slate"><b>SC.05</b> FEATURED WORK</Reveal>
          <MaskLines id="work-title" className="h2" lines={[<span className="metal">Ideas into</span>, <span className="metal">visual <span className="heat">experiences.</span></span>]} />
        </div>
        {anyDemo && (
          <Reveal as="p" className="work__note">
            <span className="demo-badge">Demo content</span>
            The pieces below are FILMFORGE concept demos showing formats and styles. They are not client
            commissions — real project films will appear here as they are released.
          </Reveal>
        )}
      </div>

      <div className="wrap">
        <LayoutGroup>
          <div className="work__filters" role="group" aria-label="Filter projects by category">
            {categories.map((c) => (
              <button key={c.key} className={`work__filter ${filter === c.key ? 'is-active' : ''}`}
                onClick={() => setFilter(c.key)} aria-pressed={filter === c.key} disabled={counts[c.key] === 0}>
                {filter === c.key && <motion.span layoutId="filter-pill" className="work__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="work__filter-label">{c.label}</span>
                <sup>{counts[c.key]}</sup>
              </button>
            ))}
          </div>

          <motion.ul layout className="work__grid" aria-live="polite">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.li key={p.id} layout className={`work__item work__item--${filter === 'all' ? p.size : 'std'}`}
                  initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 6) * 0.04 }}>
                  <button className="card scene-host" data-cursor="WATCH"
                    onClick={() => onPlay({ ...p, categoryLabel: `${labelOf(p.category)}${p.demo ? ' · CONCEPT DEMO' : ''}` })}
                    aria-label={`Play ${p.title}${p.demo ? ' (concept demo)' : ''} — ${labelOf(p.category)}`}>
                    <span className="card__media">
                      {p.poster ? <img src={p.poster} alt="" loading="lazy" /> : <Scene type={p.scene} />}
                    </span>
                    <span className="card__shade" />
                    <span className="card__top">
                      {p.demo && <span className="demo-badge">Demo</span>}
                      <span className="card__play"><Play size={16} fill="currentColor" /></span>
                    </span>
                    <span className="card__info">
                      <span className="card__cat mono">{labelOf(p.category)}{p.year ? ` · ${p.year}` : ''}</span>
                      <span className="card__title">{p.title}</span>
                      <span className="card__sum">{p.summary}</span>
                    </span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
