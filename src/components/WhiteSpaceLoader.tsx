import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './WhiteSpaceLoader.css';

interface WhiteSpaceLoaderProps {
  onComplete: () => void;
}

const WORD_ONE = ['W', 'H', 'I', 'T', 'E'];
const WORD_TWO = ['S', 'P', 'Λ', 'C', 'E'];

export function WhiteSpaceLoader({ onComplete }: WhiteSpaceLoaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 450 : 2350;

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
          aria-label="Loading WHITE SPACE Design and Build"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: '-2.5%',
            transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <div className="ws-loader__inner">
            {/* Official WHITE SPACE Architectural Open Portal Mark */}
            <svg
              className="ws-loader__svg"
              viewBox="0 0 240 165"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="wsPortalShadow"
                  x1="88"
                  y1="115"
                  x2="188"
                  y2="146"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#20211F" stopOpacity="0.28" />
                  <stop offset="48%" stopColor="#20211F" stopOpacity="0.11" />
                  <stop offset="100%" stopColor="#20211F" stopOpacity="0" />
                </linearGradient>
                <linearGradient
                  id="wsRightEdge"
                  x1="148"
                  y1="45"
                  x2="148"
                  y2="112"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#20211F" stopOpacity="0.95" />
                  <stop offset="72%" stopColor="#20211F" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#20211F" stopOpacity="0.06" />
                </linearGradient>
              </defs>

              <polygon
                className="ws-loader__shadow"
                points="88,128 148,112 194,136 125,145"
                fill="url(#wsPortalShadow)"
              />

              <path
                className="ws-loader__line ws-loader__line--left"
                d="M 88 128 L 88 22"
                stroke="#20211F"
                strokeWidth="3.8"
                strokeLinecap="square"
              />

              <path
                className="ws-loader__line ws-loader__line--top"
                d="M 88 22 L 148 45"
                stroke="#20211F"
                strokeWidth="2.9"
                strokeLinecap="round"
              />

              <path
                className="ws-loader__line ws-loader__line--right"
                d="M 148 45 L 148 112"
                stroke="url(#wsRightEdge)"
                strokeWidth="1.45"
                strokeLinecap="butt"
              />
            </svg>

            <div className="ws-loader__wordmark" aria-label="WHITE SPACE">
              <div className="ws-loader__word">
                {WORD_ONE.map((char, idx) => (
                  <span
                    key={`w1-${idx}`}
                    className="ws-loader__char"
                    style={{ animationDelay: `${0.72 + idx * 0.045}s` }}
                  >
                    {char}
                  </span>
                ))}
              </div>
              <div className="ws-loader__word">
                {WORD_TWO.map((char, idx) => (
                  <span
                    key={`w2-${idx}`}
                    className="ws-loader__char"
                    style={{ animationDelay: `${0.96 + idx * 0.045}s` }}
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>

            <div className="ws-loader__subline">
              DESIGN &nbsp;&nbsp;AND&nbsp;&nbsp; BUILD
            </div>
          </div>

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
