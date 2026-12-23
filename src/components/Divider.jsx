import { motion } from 'framer-motion';
import './Divider.css';

/** Animated timecode divider between sections. */
export default function Divider({ code = '00:00:00:00' }) {
  return (
    <div className="divider-tc wrap" aria-hidden="true">
      <motion.span className="divider-tc__line" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
        viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }} />
      <span className="divider-tc__code">TC {code}</span>
      <motion.span className="divider-tc__line divider-tc__line--r" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
        viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.2 }} />
    </div>
  );
}
