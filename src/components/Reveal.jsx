import { motion } from 'framer-motion';

/** Scroll-triggered reveal. `as` picks the element; `delay` staggers siblings. */
export default function Reveal({ as = 'div', children, delay = 0, y = 40, className = '', ...rest }) {
  const M = motion[as] || motion.div;
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay }} {...rest}>
      {children}
    </M>
  );
}

/** Line-by-line masked headline reveal. Pass lines as an array of nodes.
 *  The (visible) heading element observes the viewport and drives its
 *  masked children via variants — children start outside their mask, so
 *  they cannot be observed themselves. */
const lineVariants = {
  hidden: { y: '110%' },
  show: (i) => ({ y: '0%', transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 } }),
};

export function MaskLines({ lines, className = '', delay = 0, as = 'h2', id }) {
  const M = motion[as] || motion.h2;
  return (
    <M className={className} id={id} initial="hidden" whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ delayChildren: delay }}>
      {lines.map((line, i) => (
        <span key={i} style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em', marginBottom: '-0.08em' }}>
          <motion.span style={{ display: 'block' }} variants={lineVariants} custom={i + delay / 0.12}>
            {line}
          </motion.span>
        </span>
      ))}
    </M>
  );
}
