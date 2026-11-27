import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PageFlip } from 'page-flip';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Maximize2,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ABOUT_CONTENT, COMPANY_INFO, FOUNDER_CONTENT, PILLARS, SERVICES } from '../data/siteData';
import { ProjectRecord, loadPortfolioData } from '../data/portfolio';
import './VirtualBrochureModal.css';

interface VirtualBrochureModalProps {
  open: boolean;
  onClose: () => void;
}

interface ChapterMeta {
  index: number;
  num: string;
  label: string;
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.0;
const ZOOM_STEP = 0.25;

const CHAPTERS: ChapterMeta[] = [
  { index: 0, num: '01', label: 'Cover' },
  { index: 1, num: '02', label: 'Introduction' },
  { index: 2, num: '03', label: 'About Us' },
  { index: 3, num: '04', label: 'Philosophy' },
  { index: 4, num: '05', label: 'Services' },
  { index: 5, num: '06', label: 'Interior Design' },
  { index: 6, num: '07', label: 'Architecture' },
  { index: 7, num: '08', label: 'Projects' },
  { index: 8, num: '09', label: 'Process' },
  { index: 9, num: '10', label: 'Contact' },
];

const FALLBACK_PROJECTS: Array<{
  title: string;
  type: string;
  image: string;
}> = [
  { title: '4 BHK Tenament-1', type: 'Tenament Architecture', image: '/img/properties/2/1.webp' },
  { title: '4 BHK — Luxury Category', type: '3700 sq. ft Carpet', image: '/img/properties/8/1.webp' },
  { title: '4 BHK — Premium Category', type: '3000 sq. ft Carpet', image: '/img/properties/7/1.webp' },
  { title: 'Office 1', type: 'Office Premium Category', image: '/img/properties/9/1.webp' },
];

export function VirtualBrochureModal({ open, onClose }: VirtualBrochureModalProps) {
  const navigate = useNavigate();

  const overlayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stageHostRef = useRef<HTMLDivElement>(null);
  const sourcePagesRef = useRef<HTMLDivElement>(null);
  const flipBookRef = useRef<PageFlip | null>(null);
  const currentPageRef = useRef(0);
  const scaledGestureRef = useRef<{ x: number; y: number } | null>(null);

  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('landscape');
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [bookDims, setBookDims] = useState<{
    pageWidth: number;
    pageHeight: number;
    isPortrait: boolean;
  } | null>(null);

  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  // Load verified portfolio records
  useEffect(() => {
    if (!open || projects.length > 0) return;
    loadPortfolioData()
      .then((d) => setProjects(d.projects))
      .catch(() => setProjects([]));
  }, [open, projects.length]);

  const featuredProjects = useMemo(() => {
    if (projects.length >= 4) {
      const preferredIds = [2, 8, 7, 9];
      const chosen = preferredIds
        .map((id) => projects.find((p) => p.propertyID === id))
        .filter((p): p is ProjectRecord => Boolean(p));
      const pool = chosen.length === 4 ? chosen : projects.slice(0, 4);
      return pool.map((p) => ({
        title: p.displayTitle,
        type: p.propertyType || p.categoryName,
        image: p.mainImagePath,
      }));
    }
    return FALLBACK_PROJECTS;
  }, [projects]);

  // Lock background page scroll while modal is open and restore cleanly
  useEffect(() => {
    if (!open) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      setZoom(1);
    };
  }, [open]);

  // Measure available stage dimensions bounded strictly by actual window viewport
  useEffect(() => {
    if (!open) {
      setBookDims(null);
      return;
    }

    const measure = () => {
      const vp = viewportRef.current;
      if (!vp) return;
      const rect = vp.getBoundingClientRect();
      const vw = Math.min(rect.width, window.innerWidth);
      const vh = Math.min(rect.height, window.visualViewport?.height || window.innerHeight);

      const isNarrow = vw < 640;
      const isPortrait = vw < 820;

      const availW = Math.max(220, vw - (isNarrow ? 16 : 108));
      const availH = Math.max(280, vh - (isNarrow ? 16 : 36));
      const pageAspect = isPortrait ? 0.72 : 0.75;

      let pageWidth: number;
      let pageHeight: number;

      if (isPortrait) {
        pageWidth = Math.min(availW, 480);
        pageHeight = pageWidth / pageAspect;
        if (pageHeight > availH) {
          pageHeight = availH;
          pageWidth = pageHeight * pageAspect;
        }
      } else {
        pageWidth = Math.min(availW / 2, 540);
        pageHeight = pageWidth / pageAspect;
        if (pageHeight > availH) {
          pageHeight = availH;
          pageWidth = pageHeight * pageAspect;
        }
      }

      const nextW = Math.max(210, Math.floor(pageWidth));
      const nextH = Math.max(290, Math.floor(pageHeight));

      setBookDims((prev) => {
        if (
          prev &&
          prev.isPortrait === isPortrait &&
          Math.abs(prev.pageWidth - nextW) < 10 &&
          Math.abs(prev.pageHeight - nextH) < 10
        ) {
          return prev;
        }
        return { pageWidth: nextW, pageHeight: nextH, isPortrait };
      });
    };

    const raf = window.requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener('resize', measure);
    window.visualViewport?.addEventListener('resize', measure);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.visualViewport?.removeEventListener('resize', measure);
    };
  }, [open]);

  // Initialize PageFlip cleanly onto an unmanaged DOM container
  useEffect(() => {
    if (!open || !bookDims || !stageHostRef.current || !sourcePagesRef.current) return;

    const host = stageHostRef.current;
    host.innerHTML = '';

    const mountEl = document.createElement('div');
    host.appendChild(mountEl);

    const clonedPages = Array.from(sourcePagesRef.current.children).map(
      (child) => child.cloneNode(true) as HTMLElement
    );

    const pf = new PageFlip(mountEl, {
      width: bookDims.pageWidth,
      height: bookDims.pageHeight,
      size: 'fixed',
      minWidth: bookDims.pageWidth,
      maxWidth: bookDims.pageWidth,
      minHeight: bookDims.pageHeight,
      maxHeight: bookDims.pageHeight,
      startPage: currentPageRef.current,
      drawShadow: true,
      maxShadowOpacity: 0.45,
      flippingTime: prefersReducedMotion ? 160 : 820,
      usePortrait: true,
      autoSize: false,
      showCover: true,
      mobileScrollSupport: true,
      clickEventForward: true,
      useMouseEvents: true,
      swipeDistance: 28,
      showPageCorners: !prefersReducedMotion,
      disableFlipByClick: false,
    });

    pf.loadFromHTML(clonedPages);

    pf.on('init', (evt) => {
      const payload = evt.data as { page: number; mode: 'portrait' | 'landscape' };
      setOrientation(payload.mode);
      setCurrentPage(payload.page);
      currentPageRef.current = payload.page;
    });

    pf.on('flip', (evt) => {
      const pageIdx = Number(evt.data);
      currentPageRef.current = pageIdx;
      setCurrentPage(pageIdx);
    });

    pf.on('changeOrientation', (evt) => {
      const mode = evt.data as 'portrait' | 'landscape';
      setOrientation(mode);
    });

    flipBookRef.current = pf;
    setOrientation(bookDims.isPortrait ? 'portrait' : 'landscape');

    return () => {
      const renderCtrl = pf.getRender() as {
        render?: () => void;
        drawFrame?: () => void;
      } | null;
      if (renderCtrl) {
        renderCtrl.render = () => {};
        renderCtrl.drawFrame = () => {};
      }
      pf.destroy();
      flipBookRef.current = null;
      host.innerHTML = '';
    };
  }, [open, bookDims, prefersReducedMotion, featuredProjects]);

  const goPrev = useCallback(() => {
    const pf = flipBookRef.current;
    if (!pf) return;
    if (prefersReducedMotion) {
      pf.turnToPrevPage();
      return;
    }
    pf.flipPrev('top');
  }, [prefersReducedMotion]);

  const goNext = useCallback(() => {
    const pf = flipBookRef.current;
    if (!pf) return;
    if (prefersReducedMotion) {
      pf.turnToNextPage();
      return;
    }
    pf.flipNext('top');
  }, [prefersReducedMotion]);

  const jumpToPage = useCallback(
    (index: number) => {
      const pf = flipBookRef.current;
      if (!pf) return;
      if (prefersReducedMotion) {
        pf.turnToPage(index);
      } else {
        pf.flip(index, 'top');
      }
    },
    [prefersReducedMotion]
  );

  // Support swipe & tap page-flipping with animation when zoomed below 100% (50%, 75%)
  const handleScaledPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom >= 1) return;
    if ((e.target as HTMLElement).closest('a, button')) return;
    scaledGestureRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleScaledPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom >= 1 || !scaledGestureRef.current) return;
    const start = scaledGestureRef.current;
    scaledGestureRef.current = null;
    if ((e.target as HTMLElement).closest('a, button')) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    if (Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
      return;
    }

    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      if (relX >= rect.width * 0.45) goNext();
      else goPrev();
    }
  };

  // Sync fullscreen status and keyboard shortcuts
  useEffect(() => {
    if (!open) return;

    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };

    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, goNext, goPrev]);

  const toggleFullscreen = async () => {
    const el = overlayRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API unsupported or declined
    }
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest('[data-brochure-route]') as HTMLElement | null;
    if (target) {
      e.preventDefault();
      e.stopPropagation();
      const route = target.getAttribute('data-brochure-route');
      if (route) {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        onClose();
        navigate(route);
      }
    }
  };

  const totalPages = CHAPTERS.length;
  const formattedCounter = useMemo(() => {
    const pad = (n: number) => String(n).padStart(2, '0');
    if (orientation === 'portrait' || currentPage === 0 || currentPage >= totalPages - 1) {
      return `${pad(currentPage + 1)} / ${pad(totalPages)}`;
    }
    const second = Math.min(currentPage + 2, totalPages);
    return `${pad(currentPage + 1)}–${pad(second)} / ${pad(totalPages)}`;
  }, [orientation, currentPage, totalPages]);

  const isSpreadActive = (idx: number) => {
    if (idx === currentPage) return true;
    if (orientation === 'landscape' && currentPage > 0 && currentPage < totalPages - 1) {
      return idx === currentPage + 1;
    }
    return false;
  };

  const shellWidth = bookDims
    ? orientation === 'landscape'
      ? bookDims.pageWidth * 2
      : bookDims.pageWidth
    : undefined;
  const shellHeight = bookDims ? bookDims.pageHeight : undefined;

  const zoomedBoxWidth = shellWidth ? Math.round(shellWidth * zoom) : undefined;
  const zoomedBoxHeight = shellHeight ? Math.round(shellHeight * zoom) : undefined;

  const isLandscapeCoverCentering = zoom === 1 && orientation === 'landscape';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={overlayRef}
          className="ws-brochure-overlay"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="WHITE SPACE Virtual Brochure Flipbook"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top Bar */}
          <header className="ws-brochure-bar">
            <div className="ws-brochure-bar__brand">
              <svg
                className="ws-brochure-bar__mark"
                viewBox="0 0 46 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <polygon points="10,34 27,28 40,35 21,39" fill="#A88B63" fillOpacity="0.28" />
                <path d="M10 34V6L27 12.5V28" stroke="#F7F7F5" strokeWidth="2.1" strokeLinecap="square" />
                <path d="M27 12.5V28" stroke="#A88B63" strokeWidth="1.2" />
              </svg>
              <div className="ws-brochure-bar__meta">
                <span className="ws-brochure-bar__kicker">
                  <BookOpen size={10} style={{ display: 'inline', marginRight: 5, verticalAlign: '-1px' }} />
                  Virtual Brochure
                </span>
                <h2 className="ws-brochure-bar__title font-display">
                  WHITE SPACE <span className="ws-brochure-hide-mobile">— Studio Monograph</span>
                </h2>
              </div>
            </div>

            <div className="ws-brochure-bar__controls">
              <div className="ws-brochure-zoom-group" aria-label="Zoom Controls (50% to 200%)">
                <button
                  type="button"
                  className="ws-brochure-icon-btn"
                  onClick={() => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out brochure"
                  title="Zoom out"
                >
                  <ZoomOut size={15} />
                </button>
                <button
                  type="button"
                  className="ws-brochure-zoom-val"
                  onClick={() => setZoom(1)}
                  title="Reset zoom to 100%"
                  aria-label={`Current zoom ${Math.round(zoom * 100)}%, click to reset to 100%`}
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  type="button"
                  className="ws-brochure-icon-btn"
                  onClick={() => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in brochure"
                  title="Zoom in"
                >
                  <ZoomIn size={15} />
                </button>
              </div>

              <button
                type="button"
                className="ws-brochure-icon-btn ws-brochure-hide-mobile"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen mode' : 'Enter fullscreen mode'}
                title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              >
                {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                <span className="ws-brochure-hide-tablet">{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
              </button>

              <button
                type="button"
                className="ws-brochure-icon-btn ws-brochure-icon-btn--close"
                onClick={() => {
                  if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => {});
                  }
                  onClose();
                }}
                aria-label="Close virtual brochure"
                title="Close (Esc)"
              >
                <X size={16} />
                <span className="ws-brochure-hide-mobile">Close</span>
              </button>
            </div>
          </header>

          {/* Center Book Stage */}
          <div
            ref={viewportRef}
            className={`ws-brochure-viewport ${zoom > 1 ? 'is-zoomed' : ''}`}
            data-lenis-prevent
          >
            <button
              type="button"
              className="ws-brochure-side-arrow ws-brochure-side-arrow--prev"
              onClick={goPrev}
              disabled={currentPage === 0}
              aria-label="Previous brochure page"
            >
              <ArrowLeft size={20} strokeWidth={1.6} />
            </button>

            <div
              className={`ws-brochure-stage-outer ${isLandscapeCoverCentering ? 'is-landscape' : ''} ${
                currentPage === 0 ? 'is-front-cover' : ''
              } ${currentPage >= totalPages - 1 ? 'is-back-cover' : ''}`}
            >
              <div
                className="ws-brochure-zoom-box"
                onPointerDown={handleScaledPointerDown}
                onPointerUp={handleScaledPointerUp}
                style={{
                  width: zoomedBoxWidth ? `${zoomedBoxWidth}px` : undefined,
                  height: zoomedBoxHeight ? `${zoomedBoxHeight}px` : undefined,
                  cursor: zoom < 1 ? 'pointer' : undefined,
                }}
              >
                <div
                  className="ws-brochure-stage-zoom"
                  style={{
                    width: shellWidth ? `${shellWidth}px` : undefined,
                    height: shellHeight ? `${shellHeight}px` : undefined,
                    transform: `scale(${zoom})`,
                  }}
                >
                  <motion.div
                    ref={stageHostRef}
                    onClick={handleStageClick}
                    className={`ws-brochure-book-shell ${zoom !== 1 ? 'is-scaled' : ''}`}
                    style={{
                      width: shellWidth ? `${shellWidth}px` : undefined,
                      height: shellHeight ? `${shellHeight}px` : undefined,
                    }}
                    initial={{
                      opacity: 0,
                      y: prefersReducedMotion ? 0 : 14,
                      scale: prefersReducedMotion ? 1 : 0.97,
                    }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.15 : 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              className="ws-brochure-side-arrow ws-brochure-side-arrow--next"
              onClick={goNext}
              disabled={currentPage >= totalPages - 1}
              aria-label="Next brochure page"
            >
              <ArrowRight size={20} strokeWidth={1.6} />
            </button>

            <span className="ws-brochure-hint-pill">
              {zoom !== 1
                ? `${Math.round(zoom * 100)}% Zoom · Use Prev / Next or Tap 100% to Reset`
                : orientation === 'portrait'
                  ? 'Swipe or Tap Controls to Flip'
                  : 'Drag Page Corner, Click Edge, or Use Arrow Keys'}
            </span>
          </div>

          {/* Bottom Controls & Page Navigation Dock */}
          <footer className="ws-brochure-dock">
            <div className="ws-brochure-dock__chapters" aria-label="Brochure Pages">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.index}
                  type="button"
                  onClick={() => jumpToPage(ch.index)}
                  className={`ws-brochure-page-pill ${isSpreadActive(ch.index) ? 'is-active' : ''}`}
                  aria-current={isSpreadActive(ch.index) ? 'page' : undefined}
                >
                  <span>{ch.num}</span>
                  <span className="ws-brochure-page-pill__label">{ch.label}</span>
                </button>
              ))}
            </div>

            <div className="ws-brochure-dock__nav">
              <button
                type="button"
                className="ws-brochure-icon-btn"
                onClick={goPrev}
                disabled={currentPage === 0}
                aria-label="Previous page"
              >
                <ArrowLeft size={15} />
                <span>Prev</span>
              </button>

              <div className="ws-brochure-dock__counter" aria-live="polite">
                {formattedCounter}
              </div>

              <button
                type="button"
                className="ws-brochure-icon-btn"
                onClick={goNext}
                disabled={currentPage >= totalPages - 1}
                aria-label="Next page"
              >
                <span>Next</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </footer>

          {/* Source Pages cloned cleanly into PageFlip (Verified Studio Content Only) */}
          <div ref={sourcePagesRef} className="ws-brochure-source-staging" aria-hidden="true">
            {/* PAGE 01: Front Cover */}
            <article className="ws-sheet ws-sheet--hard" data-density="hard">
              <div className="ws-sheet__inner ws-sheet__inner--cover">
                <div className="ws-cover">
                  <div className="ws-cover__bg">
                    <img
                      src="/img/carousel-4.webp"
                      alt="WHITE SPACE luxury living room architecture"
                    />
                    <div className="ws-cover__scrim" />
                  </div>

                  <div className="ws-cover__top">
                    <div className="ws-cover__brand">
                      <svg
                        className="ws-cover__brand-mark"
                        viewBox="0 0 46 42"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <polygon points="10,34 27,28 40,35 21,39" fill="#A88B63" fillOpacity="0.34" />
                        <path d="M10 34V6L27 12.5V28" stroke="#F7F7F5" strokeWidth="2.1" strokeLinecap="square" />
                        <path d="M27 12.5V28" stroke="#D9BE97" strokeWidth="1.2" />
                      </svg>
                      <div>
                        <span className="ws-cover__brand-title">W H I T E &nbsp;S P Λ C E</span>
                        <span className="ws-cover__brand-sub">{COMPANY_INFO.tagline}</span>
                      </div>
                    </div>
                    <span className="ws-cover__issue">Studio Folio</span>
                  </div>

                  <div className="ws-cover__center">
                    <span className="ws-cover__kicker">Architecture &amp; Turnkey Interiors</span>
                    <h1 className="ws-cover__headline">
                      Spaces Shaped by <em>Quiet Light</em> &amp; Enduring Craft
                    </h1>
                    <p className="ws-cover__desc">
                      Modern architecture, smart house planning, 3D visualization, bespoke interiors, and reliable turnkey construction under one studio.
                    </p>
                  </div>

                  <div className="ws-cover__bottom">
                    <span>Rajkot · Gujarat</span>
                    <span className="ws-cover__cta-cue">Turn Page →</span>
                  </div>
                </div>
              </div>
            </article>

            {/* PAGE 02: Introduction */}
            <article className="ws-sheet">
              <div className="ws-sheet__inner">
                <div className="ws-sheet__head">
                  <span className="ws-sheet__eyebrow">01 · Introduction</span>
                  <span className="ws-sheet__folio-tag">WHITE SPACE</span>
                </div>

                <div className="ws-sheet__body">
                  <h2 className="ws-sheet__title">{ABOUT_CONTENT.headline}</h2>
                  <p className="ws-sheet__copy">{ABOUT_CONTENT.paragraphs[0]}</p>

                  <div className="ws-sheet-photo ws-sheet-photo--tall">
                    <img
                      src="/img/properties/7/1.webp"
                      alt="Open-plan architectural residence designed by WHITE SPACE"
                    />
                  </div>
                  <span className="ws-sheet-caption">
                    Spatial clarity · Balanced light &amp; functional residential flow
                  </span>

                  <div className="ws-sheet-stats">
                    <div className="ws-sheet-stat">
                      <strong>10+</strong>
                      <span>Years in Practice</span>
                    </div>
                    <div className="ws-sheet-stat">
                      <strong>06</strong>
                      <span>Core Disciplines</span>
                    </div>
                    <div className="ws-sheet-stat">
                      <strong>5.0</strong>
                      <span>Client Rating</span>
                    </div>
                  </div>
                </div>

                <div className="ws-sheet__foot">
                  <span>Introduction</span>
                  <span className="ws-sheet__foot-num">02</span>
                </div>
              </div>
            </article>

            {/* PAGE 03: About Us & Leadership */}
            <article className="ws-sheet">
              <div className="ws-sheet__inner">
                <div className="ws-sheet__head">
                  <span className="ws-sheet__eyebrow">02 · About Us</span>
                  <span className="ws-sheet__folio-tag">Practice &amp; Founder</span>
                </div>

                <div className="ws-sheet__body">
                  <h2 className="ws-sheet__title">{FOUNDER_CONTENT.headline}</h2>
                  <p className="ws-sheet__copy">{ABOUT_CONTENT.paragraphs[1]}</p>

                  <blockquote className="ws-sheet-quote">
                    <p>“{FOUNDER_CONTENT.quote}”</p>
                    <cite>
                      {FOUNDER_CONTENT.name} — {FOUNDER_CONTENT.role}
                    </cite>
                  </blockquote>

                  <div className="ws-sheet-diptych">
                    <div className="ws-sheet-photo">
                      <img
                        src={ABOUT_CONTENT.images[0]}
                        alt="WHITE SPACE open staircase and mirror wall architecture"
                      />
                    </div>
                    <div className="ws-sheet-photo">
                      <img
                        src={FOUNDER_CONTENT.image}
                        alt={`${FOUNDER_CONTENT.name} — ${FOUNDER_CONTENT.role} avatar portrait`}
                        style={{ objectPosition: 'center top' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="ws-sheet__foot">
                  <span>About WHITE SPACE</span>
                  <span className="ws-sheet__foot-num">03</span>
                </div>
              </div>
            </article>

            {/* PAGE 04: Our Philosophy */}
            <article className="ws-sheet">
              <div className="ws-sheet__inner">
                <div className="ws-sheet__head">
                  <span className="ws-sheet__eyebrow">03 · Our Philosophy</span>
                  <span className="ws-sheet__folio-tag">Design Ethos</span>
                </div>

                <div className="ws-sheet__body">
                  <h2 className="ws-sheet__title">{ABOUT_CONTENT.trustHeadline}</h2>
                  <p className="ws-sheet__copy">{ABOUT_CONTENT.trustLead}</p>

                  <div className="ws-sheet-pillars">
                    {PILLARS.map((pillar) => (
                      <div key={pillar.number} className="ws-sheet-pillar">
                        <span className="ws-sheet-pillar__num">{pillar.number}</span>
                        <div>
                          <h3 className="ws-sheet-pillar__title">{pillar.title}</h3>
                          <p className="ws-sheet-pillar__desc">{pillar.aboutSummary}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ws-sheet__foot">
                  <span>Our Philosophy</span>
                  <span className="ws-sheet__foot-num">04</span>
                </div>
              </div>
            </article>

            {/* PAGE 05: Our Services */}
            <article className="ws-sheet">
              <div className="ws-sheet__inner">
                <div className="ws-sheet__head">
                  <span className="ws-sheet__eyebrow">04 · Our Services</span>
                  <span className="ws-sheet__folio-tag">06 Capabilities</span>
                </div>

                <div className="ws-sheet__body">
                  <h2 className="ws-sheet__title">
                    Focused on Modern Architecture &amp; <em>Interior Design</em>
                  </h2>

                  <div className="ws-sheet-services-grid">
                    {SERVICES.map((srv) => (
                      <div key={srv.id} className="ws-sheet-srv-card">
                        <div className="ws-sheet-srv-card__top">
                          <span className="ws-sheet-srv-card__num">{srv.number}</span>
                          <span className="ws-sheet-srv-card__sub">{srv.subtitle}</span>
                        </div>
                        <h4>{srv.title}</h4>
                        <p>{srv.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ws-sheet__foot">
                  <span>Services Overview</span>
                  <span className="ws-sheet__foot-num">05</span>
                </div>
              </div>
            </article>

            {/* PAGE 06: Interior Design */}
            <article className="ws-sheet">
              <div className="ws-sheet__inner">
                <div className="ws-sheet__head">
                  <span className="ws-sheet__eyebrow">05 · Interior Design</span>
                  <span className="ws-sheet__folio-tag">Bespoke Living</span>
                </div>

                <div className="ws-sheet__body">
                  <h2 className="ws-sheet__title">
                    {SERVICES[3].title} — <em>{SERVICES[3].subtitle}</em>
                  </h2>
                  <p className="ws-sheet__copy">{SERVICES[3].description}</p>

                  <ul className="ws-sheet-tags">
                    {SERVICES[3].deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                    <li>Balanced Color &amp; Lighting</li>
                  </ul>

                  <div className="ws-sheet-dual-photos">
                    <div className="ws-sheet-photo">
                      <img
                        src="/img/carousel-4.webp"
                        alt="Walnut slatted ceiling living area interior"
                      />
                    </div>
                    <div className="ws-sheet-photo">
                      <img
                        src="/img/carousel-6.webp"
                        alt="Calm bedroom interior crafted in timber and neutral stone"
                      />
                    </div>
                  </div>
                  <span className="ws-sheet-caption">
                    Layered lighting, tactile timber millwork &amp; timeless furniture composition
                  </span>
                </div>

                <div className="ws-sheet__foot">
                  <span>Interior Architecture</span>
                  <span className="ws-sheet__foot-num">06</span>
                </div>
              </div>
            </article>

            {/* PAGE 07: Architecture & Design */}
            <article className="ws-sheet">
              <div className="ws-sheet__inner">
                <div className="ws-sheet__head">
                  <span className="ws-sheet__eyebrow">06 · Architecture &amp; Design</span>
                  <span className="ws-sheet__folio-tag">Form &amp; Planning</span>
                </div>

                <div className="ws-sheet__body">
                  <h2 className="ws-sheet__title">
                    Structural Clarity, Planning &amp; <em>3D Visualization</em>
                  </h2>

                  <div className="ws-sheet-spec-split">
                    <div className="ws-sheet-spec-box">
                      <h4>{SERVICES[0].title}</h4>
                      <p>{SERVICES[0].description}</p>
                    </div>
                    <div className="ws-sheet-spec-box">
                      <h4>{SERVICES[2].title}</h4>
                      <p>{SERVICES[2].description}</p>
                    </div>
                  </div>

                  <div className="ws-sheet-dual-photos">
                    <div className="ws-sheet-photo">
                      <img
                        src="/img/properties/7/2.webp"
                        alt="3D architectural interior and structural visualization"
                      />
                    </div>
                    <div className="ws-sheet-photo">
                      <img
                        src="/img/carousel-8.webp"
                        alt="Stone cladding and halo architectural lighting detail"
                      />
                    </div>
                  </div>

                  <ul className="ws-sheet-tags">
                    {SERVICES[0].deliverables.slice(0, 2).map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                    {SERVICES[2].deliverables.slice(0, 2).map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>

                <div className="ws-sheet__foot">
                  <span>Architecture &amp; Planning</span>
                  <span className="ws-sheet__foot-num">07</span>
                </div>
              </div>
            </article>

            {/* PAGE 08: Selected Projects */}
            <article className="ws-sheet">
              <div className="ws-sheet__inner">
                <div className="ws-sheet__head">
                  <span className="ws-sheet__eyebrow">07 · Selected Projects</span>
                  <span className="ws-sheet__folio-tag">Built Portfolio</span>
                </div>

                <div className="ws-sheet__body">
                  <h2 className="ws-sheet__title">Selected Residential &amp; Workspace Works</h2>

                  <div className="ws-sheet-projects-grid">
                    {featuredProjects.map((proj) => (
                      <div key={proj.title} className="ws-sheet-proj-tile">
                        <div className="ws-sheet-proj-tile__img">
                          <img src={proj.image} alt={proj.title} />
                        </div>
                        <div className="ws-sheet-proj-tile__meta">
                          <strong>{proj.title}</strong>
                          <span>{proj.type}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ws-sheet__foot">
                  <span>Selected Projects</span>
                  <span className="ws-sheet__foot-num">08</span>
                </div>
              </div>
            </article>

            {/* PAGE 09: Our Process */}
            <article className="ws-sheet">
              <div className="ws-sheet__inner">
                <div className="ws-sheet__head">
                  <span className="ws-sheet__eyebrow">08 · Our Process</span>
                  <span className="ws-sheet__folio-tag">Turnkey Delivery</span>
                </div>

                <div className="ws-sheet__body">
                  <h2 className="ws-sheet__title">
                    One Accountable Workflow from <em>Concept to Handover</em>
                  </h2>

                  <div className="ws-sheet-process">
                    <div className="ws-sheet-step">
                      <span className="ws-sheet-step__num">01</span>
                      <div>
                        <h4>Site Brief &amp; House Planning</h4>
                        <p>Listening to your vision, analyzing site requirements, and optimizing 2D layouts, daylight, and circulation.</p>
                      </div>
                    </div>
                    <div className="ws-sheet-step">
                      <span className="ws-sheet-step__num">02</span>
                      <div>
                        <h4>3D Models &amp; Live Walkthrough</h4>
                        <p>Preview your space with photorealistic 3D renders and walkthrough animations before site construction starts.</p>
                      </div>
                    </div>
                    <div className="ws-sheet-step">
                      <span className="ws-sheet-step__num">03</span>
                      <div>
                        <h4>Detailing, Materials &amp; Renovation</h4>
                        <p>Working drawings, structural coordination, custom millwork palettes, and adaptive remodeling strategy.</p>
                      </div>
                    </div>
                    <div className="ws-sheet-step">
                      <span className="ws-sheet-step__num">04</span>
                      <div>
                        <h4>Execution &amp; Turnkey Handover</h4>
                        <p>From foundation to finishing with disciplined site supervision, budget clarity, and on-time completion.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ws-sheet__foot">
                  <span>Studio Process</span>
                  <span className="ws-sheet__foot-num">09</span>
                </div>
              </div>
            </article>

            {/* PAGE 10: Back Cover / Contact */}
            <article className="ws-sheet ws-sheet--hard" data-density="hard">
              <div className="ws-sheet__inner ws-sheet__inner--cover">
                <div className="ws-backcover">
                  <div>
                    <span className="ws-backcover__eyebrow">09 · Begin a Conversation</span>
                    <h2 className="ws-backcover__title">
                      Let’s Shape Your Next Residential or Commercial Space
                    </h2>
                    <p className="ws-backcover__sub">
                      Connect with WHITE SPACE — Design and Build for architectural planning, interior design, 3D visualization, renovation, or full turnkey execution.
                    </p>
                  </div>

                  <div className="ws-backcover__cards">
                    <div className="ws-backcover__item">
                      <span>Studio Office</span>
                      <p>{COMPANY_INFO.address}</p>
                    </div>
                    <div className="ws-backcover__item">
                      <span>Telephone</span>
                      <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phone}</a>
                    </div>
                    <div className="ws-backcover__item">
                      <span>Email</span>
                      <a href={COMPANY_INFO.emailHref}>{COMPANY_INFO.email}</a>
                    </div>
                  </div>

                  <div>
                    <div className="ws-backcover__cta-row">
                      <button
                        type="button"
                        data-brochure-route="/contact"
                        className="ws-backcover__btn"
                      >
                        <span>Start a Project</span>
                        <ArrowUpRight size={14} />
                      </button>
                      <a
                        href={COMPANY_INFO.artboxxPreviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ws-backcover__btn ws-backcover__btn--ghost"
                      >
                        <span>3D Walkthrough</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>

                    <div className="ws-backcover__foot" style={{ marginTop: '0.85rem' }}>
                      <span>{COMPANY_INFO.fullTitle}</span>
                      <span>10 / 10</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
