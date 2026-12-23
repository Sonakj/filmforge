import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Player from './Player';
import { startScroll, stopScroll } from '../lib/scroll';
import './VideoModal.css';

/** Accessible modal video player (focus-trapped, Esc to close, scroll locked). */
export default function VideoModal({ item, onClose }) {
  const dialog = useRef(null);
  const closeBtn = useRef(null);

  useEffect(() => {
    if (!item) return;
    const prev = document.activeElement;
    stopScroll();
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const f = dialog.current.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    addEventListener('keydown', key);
    return () => {
      removeEventListener('keydown', key);
      document.body.style.overflow = '';
      startScroll();
      prev?.focus?.({ preventScroll: true });
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div className="vmodal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }} onClick={onClose}>
          <motion.div
            ref={dialog} className="vmodal__dialog" role="dialog" aria-modal="true" aria-labelledby="vmodal-title"
            initial={{ clipPath: 'inset(50% 0 50% 0)' }} animate={{ clipPath: 'inset(0% 0 0% 0)' }}
            exit={{ clipPath: 'inset(50% 0 50% 0)' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="vmodal__head">
              <div>
                <span className="mono vmodal__cat">{item.categoryLabel}</span>
                <h3 id="vmodal-title" className="vmodal__title">{item.title}</h3>
              </div>
              <button ref={closeBtn} className="vmodal__close" onClick={onClose} aria-label="Close video">
                <X size={22} />
              </button>
            </header>
            <div className="vmodal__media">
              <Player src={item.video} poster={item.poster} title={item.title} />
            </div>
            {item.summary && <p className="vmodal__summary">{item.summary}</p>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
