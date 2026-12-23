import Scene from './Scene';
import Reveal, { MaskLines } from './Reveal';
import { industries } from '../data/content';
import './Industries.css';

export default function Industries() {
  const names = industries.map((i) => i.name);
  return (
    <section className="section industries" aria-labelledby="ind-title">
      <div className="wrap industries__head">
        <div>
          <Reveal as="p" className="slate"><b>SC.08</b> INDUSTRIES WE SERVE</Reveal>
          <MaskLines id="ind-title" className="h2" lines={[<span className="metal">Every sector</span>, <span className="metal">has a <span className="heat">story.</span></span>]} />
        </div>
        <Reveal as="p" className="lede">
          We adapt tone, pacing and visual language to the expectations of each industry — and the people you need to reach.
        </Reveal>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <span key={k} className="marquee__group">
              {names.map((n) => <span key={n + k} className="marquee__item">{n}<i /></span>)}
            </span>
          ))}
        </div>
      </div>

      <ul className="wrap ind-grid">
        {industries.map((it, i) => (
          <Reveal as="li" key={it.name} delay={(i % 4) * 0.06} className={`ind ind--${i + 1} scene-host`} tabIndex={0}>
            <span className="ind__media"><Scene type={it.scene} /></span>
            <span className="ind__shade" />
            <span className="ind__idx mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="ind__body">
              <span className="ind__name">{it.name}</span>
              <span className="ind__line">{it.line}</span>
            </span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
