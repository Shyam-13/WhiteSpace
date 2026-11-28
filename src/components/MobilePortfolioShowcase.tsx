import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { ProjectRecord } from '../data/portfolio';
import './MobilePortfolioShowcase.css';

interface MobilePortfolioShowcaseProps {
  projects: ProjectRecord[];
}

function padTwo(n: number): string {
  return String(n).padStart(2, '0');
}

export function MobilePortfolioShowcase({ projects }: MobilePortfolioShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  // Sync active slide accurately as visitor scrolls/swipes the horizontal snap track
  const syncActiveSlide = useCallback(() => {
    const track = trackRef.current;
    if (!track || projects.length === 0) return;

    const trackLeft = track.getBoundingClientRect().left;
    let closestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dist = Math.abs(el.getBoundingClientRect().left - trackLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    setActiveIdx(closestIndex);
  }, [projects.length]);

  const handleTrackScroll = useCallback(() => {
    if (!hasInteracted) setHasInteracted(true);
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      syncActiveSlide();
    });
  }, [hasInteracted, syncActiveSlide]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      if (projects.length === 0) return;
      const clamped = Math.max(0, Math.min(projects.length - 1, targetIdx));
      const slideEl = slideRefs.current[clamped];
      if (!slideEl) return;

      setHasInteracted(true);
      slideEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'start',
      });
      setActiveIdx(clamped);
    },
    [projects.length, prefersReducedMotion]
  );

  if (projects.length === 0) return null;

  const totalCount = projects.length;
  const progressPercent = ((activeIdx + 1) / totalCount) * 100;
  const nextProject = activeIdx < totalCount - 1 ? projects[activeIdx + 1] : null;

  return (
    <div className="ws-mob-folio" aria-label="Selected Architectural Projects Showcase">
      {/* Subtle First-Interaction Drag Cue */}
      <div className={`ws-mob-folio__hint ${hasInteracted ? 'is-hidden' : ''}`} aria-hidden={hasInteracted}>
        <MoveHorizontal size={14} strokeWidth={1.6} />
        <span>Swipe to explore works</span>
      </div>

      {/* Horizontal CSS Scroll-Snap Stage */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="ws-mob-folio__track"
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected architectural works"
      >
        {projects.map((project, idx) => {
          const isActive = idx === activeIdx;
          const slideNum = `${padTwo(idx + 1)} / ${padTwo(totalCount)}`;
          return (
            <div
              key={project.propertyID}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className={`ws-mob-folio__slide ${isActive ? 'is-active' : ''}`}
            >
              <Link
                to={`/projects/${project.slug}`}
                className="ws-mob-folio__card"
                aria-label={`${project.displayTitle} — ${project.categoryName}. View project details`}
              >
                <div className="ws-mob-folio__media">
                  <img
                    src={project.mainImagePath}
                    alt={`${project.displayTitle} architectural interior and exterior`}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="ws-mob-folio__img"
                  />
                </div>

                {/* Light feather top bar & anchored lower gradient for legibility */}
                <div className="ws-mob-folio__scrim" aria-hidden="true" />

                <div className="ws-mob-folio__top">
                  <span className="ws-mob-folio__category">{project.categoryName}</span>
                  <span className="ws-mob-folio__index">{slideNum}</span>
                </div>

                <div className="ws-mob-folio__bottom">
                  <span className="ws-mob-folio__spec">
                    {project.propertyType || 'Architecture & Interiors'} · Rajkot
                  </span>
                  <h3 className="ws-mob-folio__title">{project.displayTitle}</h3>
                  <div className="ws-mob-folio__cta-line">
                    <span className="ws-mob-folio__view-link">
                      <span>View Project</span>
                      <ArrowUpRight size={15} strokeWidth={1.7} />
                    </span>
                    <span className="ws-mob-folio__frames">{project.gallery.length} Frames</span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Progress Bar, Active Counter & Next Project Preview Controls */}
      <div className="ws-mob-folio__footer container">
        <div className="ws-mob-folio__progress-wrap">
          <div className="ws-mob-folio__counter" aria-live="polite">
            <strong>{padTwo(activeIdx + 1)}</strong>
            <span>/ {padTwo(totalCount)}</span>
          </div>

          <div className="ws-mob-folio__progress-track" aria-hidden="true">
            <div
              className="ws-mob-folio__progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="ws-mob-folio__arrows">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIdx - 1)}
              disabled={activeIdx === 0}
              className="ws-mob-folio__arrow-btn"
              aria-label="Previous project"
            >
              <ArrowLeft size={15} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIdx + 1)}
              disabled={activeIdx >= totalCount - 1}
              className="ws-mob-folio__arrow-btn"
              aria-label="Next project"
            >
              <ArrowRight size={15} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Minimal Interactive Next Project Peek Strip */}
        {nextProject ? (
          <button
            type="button"
            onClick={() => scrollToSlide(activeIdx + 1)}
            className="ws-mob-folio__next-peek"
          >
            <span className="ws-mob-folio__next-label">Next Showcase</span>
            <span className="ws-mob-folio__next-title">
              {nextProject.displayTitle}
              <ArrowRight size={14} strokeWidth={1.6} />
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => scrollToSlide(0)}
            className="ws-mob-folio__next-peek"
          >
            <span className="ws-mob-folio__next-label">Back to Start</span>
            <span className="ws-mob-folio__next-title">
              {projects[0].displayTitle}
              <ArrowLeft size={14} strokeWidth={1.6} />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
