import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import './CircularPerspectives.css';

gsap.registerPlugin(ScrollTrigger);

interface GalleryPlate {
  src: string;
  alt: string;
  w: number;
  h: number;
}

// Pure architectural & interior photographs (no project cards/metadata)
const GALLERY_PLATES: GalleryPlate[] = [
  { src: '/img/carousel-4.webp', alt: 'Warm walnut ceiling slats and lounge lighting', w: 280, h: 420 },
  { src: '/img/properties/2/1.webp', alt: 'Minimalist bedroom headboard and linear cove lighting', w: 245, h: 365 },
  { src: '/img/properties/7/1.webp', alt: 'Open-plan living and dining interior suite', w: 300, h: 450 },
  { src: '/img/carousel-6.webp', alt: 'Fluted timber wall paneling and study corner', w: 250, h: 380 },
  { src: '/img/properties/2/4.webp', alt: 'Architectural staircase and marble dining space', w: 278, h: 430 },
  { src: '/img/carousel-5.webp', alt: 'Curved sculptural seating and bespoke joinery', w: 240, h: 360 },
  { src: '/img/carousel-8.webp', alt: 'Stone vanity cladding with warm halo pendant', w: 290, h: 440 },
  { src: '/img/properties/7/5.webp', alt: 'Modern kitchen island with dark stone backsplash', w: 255, h: 390 },
  { src: '/img/carousel-7.webp', alt: 'Illuminated display cabinetry and neutral millwork', w: 272, h: 415 },
  { src: '/img/properties/2/2.webp', alt: 'Contemporary kitchen proportions and natural daylight', w: 245, h: 372 },
];

export function CircularPerspectives() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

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

  // Repeatable GSAP ScrollTrigger entrance animation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const headTween = gsap.fromTo(
        '.js-cp-head-reveal',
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
        '.js-cp-stage-reveal',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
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

  // Track viewport visibility to avoid offscreen animation work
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

  // Set card dimensions only on mount/resize (never inside requestAnimationFrame)
  useEffect(() => {
    const applySizes = () => {
      const vw = window.innerWidth;
      const sizeFactor = vw < 640 ? 0.64 : vw < 1024 ? 0.82 : 1;
      for (let i = 0; i < GALLERY_PLATES.length; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        const plate = GALLERY_PLATES[i];
        card.style.width = `${Math.round(plate.w * sizeFactor)}px`;
        card.style.height = `${Math.round(plate.h * sizeFactor)}px`;
      }
    };
    applySizes();
    window.addEventListener('resize', applySizes);
    return () => window.removeEventListener('resize', applySizes);
  }, []);

  // Smooth curved arc animation loop without layout writes or mobile subpixel vibration
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = GALLERY_PLATES.length;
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

        const spacing = vw < 640 ? 195 : isTablet ? 258 : 308;
        const arcDepth = isTablet ? 40 : 52;
        const rotDeg = isTablet ? 11 : 12.5;
        const yArc = isMobile ? 10 : 16;

        if (!horizontalDragRef.current) {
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
            offsetRef.current += isMobile ? 0.0016 : 0.0024;
          }
        }

        for (let i = 0; i < n; i++) {
          const card = cardRefs.current[i];
          const img = imgRefs.current[i];
          if (!card) continue;

          const d = wrapDistance(i - offsetRef.current);
          const absD = Math.abs(d);

          if (absD > 3.9) {
            if (card.style.opacity !== '0') {
              card.style.opacity = '0';
              card.style.pointerEvents = 'none';
            }
            continue;
          }

          const x = d * spacing;
          const y = Math.pow(absD, 1.35) * yArc;
          const scale = Math.max(0.76, 1 - absD * 0.055);
          const opacity = absD > 3.15 ? Math.max(0, 1 - (absD - 3.15) * 1.4) : 1;
          const zIndex = Math.round(100 - absD * 10);

          card.style.opacity = opacity.toFixed(3);
          card.style.pointerEvents = opacity > 0.2 ? 'auto' : 'none';
          card.style.zIndex = String(zIndex);

          if (isMobile) {
            // Clean 2D GPU curved arc on mobile (prevents 3D rotateY/translateZ subpixel shimmer)
            card.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(
              2
            )}px), 0px) scale(${scale.toFixed(3)})`;
            if (img) img.style.transform = '';
          } else {
            const z = -Math.pow(absD, 1.45) * arcDepth;
            const rotateY = -d * rotDeg;
            card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(
              1
            )}px), ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
            if (img) {
              img.style.transform = `translate3d(${(-d * 10).toFixed(1)}px, 0, 0)`;
            }
          }
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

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
        // Vertical scroll intent: release drag immediately so vertical scrolling stays smooth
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
    const step = -dx / 260;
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
    <section
      ref={sectionRef}
      className="ws-curved-gallery"
      aria-label="Curated Architecture and Interior Design Perspectives in Rajkot"
    >
      <div className="container">
        <div className="ws-curved-gallery__head js-cp-head-reveal">
          <div>
            <span className="eyebrow">Curated Perspectives · Rajkot</span>
            <h2 className="display-lg ws-curved-gallery__title">
              Architecture &amp; Interior <em>Craft in Harmony</em>
            </h2>
          </div>

          <div className="ws-curved-gallery__actions">
            <div className="ws-curved-gallery__controls">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                aria-label="Scroll gallery left"
                className="ws-curved-gallery__btn"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => stepBy(1)}
                aria-label="Scroll gallery right"
                className="ws-curved-gallery__btn"
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>

            <Link to="/gallery" className="btn-editorial" data-cursor="GALLERY">
              <span>Explore Gallery</span>
              <ArrowUpRight className="btn-arrow" size={16} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </div>

      {/* Full-bleed panoramic 3D curved arc stage */}
      <div
        ref={stageRef}
        className={`ws-curved-gallery__stage js-cp-stage-reveal ${isDragging ? 'is-dragging' : ''}`}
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
        <div className="ws-curved-gallery__perspective">
          {GALLERY_PLATES.map((plate, idx) => (
            <div
              key={plate.src}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="ws-curved-gallery__card"
            >
              <div className="ws-curved-gallery__card-inner">
                <img
                  ref={(el) => {
                    imgRefs.current[idx] = el;
                  }}
                  src={plate.src}
                  alt={plate.alt}
                  loading={idx < 5 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container ws-curved-gallery__foot js-cp-head-reveal">
        <span className="ws-curved-gallery__hint">Drag or use arrows to explore spatial compositions</span>
        <Link to="/gallery" className="ws-curved-gallery__foot-cta">
          <span>View All Interior &amp; Architectural Plates</span>
          <ArrowUpRight size={14} strokeWidth={1.6} />
        </Link>
      </div>
    </section>
  );
}
