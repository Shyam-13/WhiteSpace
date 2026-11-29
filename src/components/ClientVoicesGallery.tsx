import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MessageSquareQuote, Star, X } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';
import './ClientVoicesGallery.css';

gsap.registerPlugin(ScrollTrigger);

const HOMEPAGE_REVIEWS = TESTIMONIALS.slice(0, 8);

export function ClientVoicesGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const offsetRef = useRef(0);
  const targetOffsetRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const pointerActiveRef = useRef(false);
  const horizontalDragRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragLastXRef = useRef(0);
  const hoveredRef = useRef(false);
  const inViewRef = useRef(true);

  const [isDragging, setIsDragging] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Repeatable GSAP ScrollTrigger reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const headTween = gsap.fromTo(
        '.js-cv-head-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: 'top 94%',
            end: 'bottom 2%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      const stageTween = gsap.fromTo(
        '.js-cv-stage-reveal',
        { y: 38, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.95,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'bottom 2%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > window.innerHeight * 0.02) {
        headTween.play(0);
        stageTween.play(0);
      }
    }, sectionRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 360);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { rootMargin: '120px 0px' }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const applyWidth = () => {
      const vw = window.innerWidth;
      const cardWidth = vw < 640 ? 275 : vw < 1024 ? 310 : 340;
      for (let i = 0; i < HOMEPAGE_REVIEWS.length; i++) {
        const card = cardRefs.current[i];
        if (card) card.style.width = `${cardWidth}px`;
      }
    };
    applyWidth();
    window.addEventListener('resize', applyWidth);
    return () => window.removeEventListener('resize', applyWidth);
  }, []);

  // Continuous 3D curved arc carousel loop for the 8 homepage reviews
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = HOMEPAGE_REVIEWS.length;
    let rafId = 0;

    const wrapDistance = (raw: number) => {
      let d = raw % n;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return d;
    };

    const renderFrame = () => {
      if (inViewRef.current) {
        const vw = window.innerWidth;
        const isMobile = vw < 768;
        const isTablet = vw >= 768 && vw < 1024;

        const spacing = vw < 640 ? 295 : isTablet ? 345 : 378;
        const arcDepth = isTablet ? 38 : 48;
        const rotDeg = isTablet ? 10 : 12;
        const yArc = isMobile ? 9 : 14;

        if (!horizontalDragRef.current && !modalOpen) {
          if (targetOffsetRef.current !== null) {
            const diff = targetOffsetRef.current - offsetRef.current;
            offsetRef.current += diff * 0.12;
            if (Math.abs(diff) < 0.002) {
              offsetRef.current = targetOffsetRef.current;
              targetOffsetRef.current = null;
            }
          } else if (Math.abs(velocityRef.current) > 0.0002) {
            offsetRef.current += velocityRef.current;
            velocityRef.current *= 0.92;
          } else if (!hoveredRef.current && !prefersReduced) {
            offsetRef.current += isMobile ? 0.0014 : 0.0019;
          }
        }

        for (let i = 0; i < n; i++) {
          const card = cardRefs.current[i];
          if (!card) continue;

          const d = wrapDistance(i - offsetRef.current);
          const absD = Math.abs(d);

          if (absD > 3.45) {
            if (card.style.opacity !== '0') {
              card.style.opacity = '0';
              card.style.pointerEvents = 'none';
            }
            continue;
          }

          const x = d * spacing;
          const y = Math.pow(absD, 1.35) * yArc;
          const scale = Math.max(0.8, 1 - absD * 0.055);
          const opacity = absD > 2.65 ? Math.max(0, 1 - (absD - 2.65) * 1.25) : 1;
          const zIndex = Math.round(100 - absD * 10);

          card.style.opacity = opacity.toFixed(3);
          card.style.pointerEvents = opacity > 0.2 ? 'auto' : 'none';
          card.style.zIndex = String(zIndex);

          if (isMobile) {
            card.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(
              2
            )}px), 0px) scale(${scale.toFixed(3)})`;
          } else {
            const z = -Math.pow(absD, 1.45) * arcDepth;
            const rotateY = -d * rotDeg;
            card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(
              1
            )}px), ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          }
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [modalOpen]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modalOpen]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerActiveRef.current = true;
    horizontalDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    dragLastXRef.current = e.clientX;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerActiveRef.current) return;

    if (!horizontalDragRef.current) {
      const dxTotal = Math.abs(e.clientX - dragStartXRef.current);
      const dyTotal = Math.abs(e.clientY - dragStartYRef.current);
      if (dyTotal > 10 && dyTotal > dxTotal) {
        pointerActiveRef.current = false;
        return;
      }
      if (dxTotal > 10 && dxTotal > dyTotal * 1.15) {
        horizontalDragRef.current = true;
        targetOffsetRef.current = null;
        velocityRef.current = 0;
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      } else {
        return;
      }
    }

    const dx = e.clientX - dragLastXRef.current;
    dragLastXRef.current = e.clientX;
    const step = -dx / 300;
    offsetRef.current += step;
    velocityRef.current = step * 0.85;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerActiveRef.current = false;
    if (!horizontalDragRef.current) return;
    horizontalDragRef.current = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if capture already released
    }
  };

  const stepBy = (delta: number) => {
    const base = targetOffsetRef.current !== null ? targetOffsetRef.current : offsetRef.current;
    targetOffsetRef.current = Math.round(base) + delta;
    velocityRef.current = 0;
  };

  return (
    <>
      <section
        ref={sectionRef}
        className="ws-voices-curved"
        aria-label="Client Voices Curved Review Gallery"
      >
        <div className="container">
          <div className="ws-voices-curved__head js-cv-head-reveal">
            <div>
              <span className="eyebrow">Client Voices · Rajkot, Gujarat</span>
              <h2 className="display-lg ws-voices-curved__title">
                Trusted Design &amp; Build Partner in <em>Rajkot</em>
              </h2>
            </div>

            <div className="ws-voices-curved__actions">
              <div className="ws-voices-curved__arrows">
                <button
                  type="button"
                  onClick={() => stepBy(-1)}
                  aria-label="Previous client review"
                  className="ws-curved-gallery__btn"
                >
                  <ArrowLeft size={16} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => stepBy(1)}
                  aria-label="Next client review"
                  className="ws-curved-gallery__btn"
                >
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="btn-editorial btn-editorial--solid"
                data-cursor="REVIEWS"
              >
                <MessageSquareQuote size={15} strokeWidth={1.6} />
                <span>View All Reviews ({TESTIMONIALS.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full-bleed curved 3D perspective carousel of 8 reviews */}
        <div
          ref={stageRef}
          className={`ws-voices-curved__stage js-cv-stage-reveal ${isDragging ? 'is-dragging' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onMouseEnter={() => {
            hoveredRef.current = true;
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
          }}
          data-cursor="DRAG"
        >
          <div className="ws-voices-curved__perspective">
            {HOMEPAGE_REVIEWS.map((item, idx) => (
              <div
                key={item.name}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="ws-voices-curved__card"
              >
                <article className="ws-voices-curved__card-inner">
                  <div className="ws-voices-curved__card-top">
                    <div className="ws-voices-curved__stars" aria-label="5 out of 5 stars">
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star key={sIdx} size={13} fill="#A88B63" stroke="#A88B63" />
                      ))}
                    </div>
                    <span className="ws-voices-curved__tag">{item.projectTag}</span>
                  </div>

                  <blockquote className="ws-voices-curved__quote font-display">
                    “{item.review}”
                  </blockquote>

                  <div className="ws-voices-curved__author">
                    {item.image ? (
                      <img src={item.image} alt={item.name} loading="lazy" />
                    ) : (
                      <div className="ws-voices-curved__avatar" aria-hidden="true">
                        {item.initials}
                      </div>
                    )}
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="container ws-voices-curved__foot js-cv-head-reveal">
          <span className="ws-curved-gallery__hint">
            5.0 / 5 Rating · Drag to browse {HOMEPAGE_REVIEWS.length} featured client stories
          </span>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="ws-voices-curved__foot-btn"
          >
            <span>Open All {TESTIMONIALS.length} Reviews</span>
            <ArrowRight size={14} strokeWidth={1.6} />
          </button>
        </div>
      </section>

      {/* All Client Reviews Popup Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="ws-reviews-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="All Client Reviews"
          >
            <motion.div
              className="ws-reviews-modal"
              data-lenis-prevent
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="ws-reviews-modal__header">
                <div>
                  <span className="eyebrow">Client Voices · 5.0 / 5 Rating</span>
                  <h3 className="display-md ws-reviews-modal__title">
                    All Client Reviews ({TESTIMONIALS.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="ws-reviews-modal__close"
                  aria-label="Close reviews popup"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="ws-reviews-modal__body" data-lenis-prevent>
                <div className="ws-reviews-modal__grid">
                  {TESTIMONIALS.map((item) => (
                    <article key={item.name} className="ws-reviews-modal__item">
                      <div className="ws-voices-curved__card-top">
                        <div className="ws-voices-curved__stars" aria-label="5 out of 5 stars">
                          {Array.from({ length: item.rating }).map((_, sIdx) => (
                            <Star key={sIdx} size={13} fill="#A88B63" stroke="#A88B63" />
                          ))}
                        </div>
                        <span className="ws-voices-curved__tag">{item.projectTag}</span>
                      </div>

                      <blockquote className="ws-reviews-modal__quote font-display">
                        “{item.review}”
                      </blockquote>

                      <div className="ws-voices-curved__author">
                        {item.image ? (
                          <img src={item.image} alt={item.name} loading="lazy" />
                        ) : (
                          <div className="ws-voices-curved__avatar" aria-hidden="true">
                            {item.initials}
                          </div>
                        )}
                        <div>
                          <strong>{item.name}</strong>
                          <span>{item.role}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
