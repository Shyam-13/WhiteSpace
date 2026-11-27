import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, RotateCw, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import './DesignPreviewModal.css';

interface DesignPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function DesignPreviewModal({ open, onClose }: DesignPreviewModalProps) {
  const [loading, setLoading] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const [attemptKey, setAttemptKey] = useState(0);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    setBlocked(false);

    const fallbackTimer = window.setTimeout(() => {
      setLoading((prev) => {
        if (prev) setBlocked(true);
        return false;
      });
    }, 8000);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, attemptKey]);

  const handleRetry = () => {
    setAttemptKey((k) => k + 1);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="ws-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Live Interactive 3D Design Preview"
        >
          <motion.div
            className="ws-modal"
            data-lenis-prevent
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ws-modal__header">
              <div className="ws-modal__heading-wrap">
                <span className="eyebrow">Interactive 3D Walkthrough</span>
                <h3 className="ws-modal__title font-display">Experience Our Design Work Live</h3>
              </div>

              <div className="ws-modal__actions">
                <a
                  href={COMPANY_INFO.artboxxPreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ws-modal__ext"
                >
                  <span>Full Screen</span>
                  <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="ws-modal__close"
                  aria-label="Close design preview"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="ws-modal__body" data-lenis-prevent>
              {loading && !blocked && (
                <div className="ws-modal__state">
                  <div className="ws-modal__spinner" />
                  <p>Loading interactive 3D walkthrough…</p>
                  <a
                    href={COMPANY_INFO.artboxxPreviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ws-modal__fallback-link"
                  >
                    Prefer opening directly in a new tab?
                  </a>
                </div>
              )}

              {blocked ? (
                <div className="ws-modal__state">
                  <h4 className="font-display ws-modal__fallback-title">
                    Interactive 3D Viewer Ready in New Tab
                  </h4>
                  <p className="ws-modal__fallback-copy">
                    Embedded external viewers can be limited on mobile browsers or strict privacy settings. Launch the full 3D walkthrough directly or retry loading here.
                  </p>
                  <div className="ws-modal__fallback-actions">
                    <a
                      href={COMPANY_INFO.artboxxPreviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial btn-editorial--solid"
                    >
                      <span>Open 3D Walkthrough</span>
                      <ExternalLink size={15} />
                    </a>
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="btn-editorial"
                    >
                      <RotateCw size={15} />
                      <span>Retry Frame</span>
                    </button>
                  </div>
                </div>
              ) : (
                <iframe
                  key={attemptKey}
                  src={COMPANY_INFO.artboxxPreviewUrl}
                  title="WHITE SPACE Interactive Design Preview"
                  className="ws-modal__iframe"
                  allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer"
                  allowFullScreen
                  style={{ opacity: loading ? 0 : 1 }}
                  onLoad={() => setLoading(false)}
                  onError={() => {
                    setLoading(false);
                    setBlocked(true);
                  }}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
