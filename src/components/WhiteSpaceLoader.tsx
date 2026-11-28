import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './WhiteSpaceLoader.css';

interface WhiteSpaceLoaderProps {
  onComplete: () => void;
}

export function WhiteSpaceLoader({ onComplete }: WhiteSpaceLoaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 450 : 2100;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="ws-loader"
          role="status"
          aria-label="Loading WHITESPACE Design and Build"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: '-2%',
            transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <motion.div
            className="ws-loader__inner"
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/img/whitespace-logo.png"
              alt="WHITESPACE — Design and Build"
              width={556}
              height={297}
              decoding="async"
              fetchPriority="high"
              className="ws-loader__logo-img"
            />
          </motion.div>

          <button
            type="button"
            className="ws-loader__skip"
            onClick={() => setVisible(false)}
          >
            Enter Studio
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
