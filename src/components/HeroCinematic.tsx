import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import './HeroCinematic.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroSlideItem {
  image: string;
  alt: string;
  caption: string;
  eyebrow: string;
  titlePrefix: string;
  titleItalic: string;
  titleSuffix: string;
  subtitle: string;
}

const HERO_GALLERY: HeroSlideItem[] = [
  {
    image: '/img/carousel-4.webp',
    alt: 'WHITE SPACE luxury living room with walnut ceiling slats and bronze pendant chandelier',
    caption: '01 · Living & Lounge Architecture',
    eyebrow: 'Bespoke Architecture & Turnkey Interiors',
    titlePrefix: 'Spaces Shaped by ',
    titleItalic: 'Quiet Light',
    titleSuffix: ' & Enduring Craft',
    subtitle:
      'We design and build modern homes, curated interiors, and structurally sound spaces—guiding every detail from initial plan to turnkey completion.',
  },
  {
    image: '/img/properties/7/1.webp',
    alt: 'WHITE SPACE open-plan dining and living suite with warm architectural lighting',
    caption: '02 · Residential Suite Design',
    eyebrow: 'Residential Suites & Spatial Harmony',
    titlePrefix: 'Living Environments Built with ',
    titleItalic: 'Precision',
    titleSuffix: ' & Warmth',
    subtitle:
      'Thoughtful floor plans, layered lighting, and custom furniture compositions tailored to contemporary family living.',
  },
  {
    image: '/img/carousel-6.webp',
    alt: 'WHITE SPACE modern bedroom interior with fluted timber paneling',
    caption: '03 · Private Bedroom Craft',
    eyebrow: 'Private Interiors & Millwork',
    titlePrefix: 'Calm Sanctuaries Crafted in ',
    titleItalic: 'Timber',
    titleSuffix: ' & Stone',
    subtitle:
      'Every private suite balances tactile material palettes, natural daylight, and uncluttered architectural proportion.',
  },
  {
    image: '/img/carousel-5.webp',
    alt: 'WHITE SPACE contemporary living area with curved sculptural seating',
    caption: '04 · Spatial Flow & Proportion',
    eyebrow: 'House Planning & 3D Visualization',
    titlePrefix: 'Experience Every ',
    titleItalic: 'Detail',
    titleSuffix: ' Before Construction Begins',
    subtitle:
      'Photorealistic 3D walkthroughs, efficient space planning, and structural clarity for confident decision-making.',
  },
  {
    image: '/img/carousel-8.webp',
    alt: 'WHITE SPACE minimalist architectural vanity with stone cladding and halo lighting',
    caption: '05 · Bespoke Material Detailing',
    eyebrow: 'End-to-End Design & Build',
    titlePrefix: 'From Foundation to ',
    titleItalic: 'Final Finish',
    titleSuffix: ' Without Compromise',
    subtitle:
      'Over 10+ years of integrated architecture, remodeling, and reliable turnkey execution delivered on schedule.',
  },
];

const BRAND_TITLE_WORDS = ['WHITE', 'SPACE', '·', 'DESIGN', 'AND', 'BUILD'];

interface HeroCinematicProps {
  ready?: boolean;
}

export function HeroCinematic({ ready = true }: HeroCinematicProps) {
  const heroRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);

  const [slideIdx, setSlideIdx] = useState(0);

  // Auto-advance across 5 architectural hero slides once loader completes
  useEffect(() => {
    if (!ready) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_GALLERY.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [ready]);

  // Entrance text & brand wordmark animation synced with loader & scroll re-entry
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ready || hasAnimatedRef.current || !heroRef.current) return;
    hasAnimatedRef.current = true;

    const runHeroIntro = () => {
      gsap.fromTo(
        '.js-hero-topbar-rule',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.95, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.js-hero-brand-word',
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        '.js-hero-enter',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.09,
          delay: 0.12,
          ease: 'power3.out',
        }
      );
    };

    const ctx = gsap.context(() => {
      runHeroIntro();

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        onEnterBack: () => runHeroIntro(),
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  // Continuous scroll parallax transition into next section
  useEffect(() => {
    const hero = heroRef.current;
    const parallaxEl = parallaxRef.current;
    const contentEl = contentRef.current;
    if (!hero || !parallaxEl || !contentEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(parallaxEl, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentEl, {
        y: -32,
        opacity: 0.28,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: '40% top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const currentSlide = HERO_GALLERY[slideIdx];
  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + HERO_GALLERY.length) % HERO_GALLERY.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_GALLERY.length);

  return (
    <section ref={heroRef} className="ws-hero-cine" aria-label="WHITE SPACE Interior & Architecture Studio">
      {/* Parallax outer container + multi-image fast smooth Ken Burns zoom */}
      <div ref={parallaxRef} className="ws-hero-cine__parallax" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.image}
            className="ws-hero-cine__slide-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={`ws-hero-cine__kenburns ${ready ? 'is-playing' : ''}`}>
              <img
                src={currentSlide.image}
                alt={currentSlide.alt}
                className="ws-hero-cine__img"
                decoding="async"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="ws-hero-cine__scrim" aria-hidden="true" />

      <div ref={contentRef} className="container ws-hero-cine__container">
        <div className="ws-hero-cine__topbar">
          <div className="ws-hero-cine__brand-line" aria-label="WHITE SPACE DESIGN AND BUILD">
            {BRAND_TITLE_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`} className="ws-hero-cine__word-mask">
                <span
                  className={`js-hero-brand-word ws-hero-cine__brand-word ${
                    word === '·' ? 'is-dot' : ''
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.span
              key={currentSlide.caption}
              className="ws-hero-cine__meta-loc js-hero-enter"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {currentSlide.caption}
            </motion.span>
          </AnimatePresence>

          <div className="ws-hero-cine__topbar-rule js-hero-topbar-rule" />
        </div>

        <div className="ws-hero-cine__grid">
          <div className="ws-hero-cine__left">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.image}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="eyebrow ws-hero-cine__eyebrow">{currentSlide.eyebrow}</span>
                <h1 className="display-xl ws-hero-cine__title">
                  {currentSlide.titlePrefix}
                  <em>{currentSlide.titleItalic}</em>
                  {currentSlide.titleSuffix}
                </h1>
                <p className="ws-hero-cine__lead">{currentSlide.subtitle}</p>
              </motion.div>
            </AnimatePresence>

            <div className="ws-hero-cine__actions js-hero-enter">
              <Link to="/projects" className="btn-editorial btn-editorial--light" data-cursor="EXPLORE">
                <span>Explore Selected Works</span>
                <ArrowUpRight className="btn-arrow" size={16} strokeWidth={1.6} />
              </Link>
              <Link to="/contact" className="ws-hero-cine__text-cta">
                <span>Discuss Your Project</span>
                <ArrowRight size={15} strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          <div className="ws-hero-cine__right js-hero-enter">
            {/* Compact 5-slide switcher + scroll cue */}
            <div className="ws-hero-cine__controls-row">
              <div className="ws-hero-cine__slider-nav" aria-label="Hero showcase slides">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous hero photo"
                  className="ws-hero-cine__nav-btn"
                >
                  <ArrowLeft size={14} strokeWidth={1.6} />
                </button>
                <div className="ws-hero-cine__dots" role="tablist">
                  {HERO_GALLERY.map((item, idx) => (
                    <button
                      key={item.image}
                      type="button"
                      role="tab"
                      aria-selected={idx === slideIdx}
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => setSlideIdx(idx)}
                      className={`ws-hero-cine__dot ${idx === slideIdx ? 'is-active' : ''}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next hero photo"
                  className="ws-hero-cine__nav-btn"
                >
                  <ArrowRight size={14} strokeWidth={1.6} />
                </button>
              </div>

              <a href="#studio-intro" className="ws-hero-cine__scroll">
                <span>Scroll</span>
                <ArrowDown size={14} strokeWidth={1.6} className="ws-hero-cine__scroll-arrow" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
