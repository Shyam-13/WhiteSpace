import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './GalleryPage.css';

gsap.registerPlugin(ScrollTrigger);

type RatioKind = 'wide' | 'cinema' | 'landscape' | 'square' | 'portrait';

interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  ratio: RatioKind;
  span?: string;
}

interface InteractiveSlot {
  id: string;
  ratio: RatioKind;
  slotClass: string;
  images: Array<{ src: string; alt: string }>;
}

interface CinematicPanel {
  id: string;
  src: string;
  alt: string;
  ratio: RatioKind;
  panelClass: string;
}

interface OverlapPlate {
  id: string;
  src: string;
  alt: string;
  ratio: RatioKind;
  layerClass: string;
}

/* ==========================================================================
   SECTION 01 — Homepage-Style Project Gallery (30 Unique Images)
   ========================================================================== */
const SECTION_01_PHOTOS: GalleryPhoto[] = [
  { id: 's1-01', src: '/img/properties/7/1.webp', alt: 'Open dining and lounge vista', ratio: 'wide', span: 'ws-hp-tile--wide' },
  { id: 's1-02', src: '/img/properties/2/1.webp', alt: 'Linear cove-lit master bedroom', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-03', src: '/img/properties/3/2.webp', alt: 'Warm minimal timber dressing joinery', ratio: 'square', span: 'ws-hp-tile--sq' },
  { id: 's1-04', src: '/img/properties/2/2.webp', alt: 'Modern U-shaped kitchen cabinetry', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-05', src: '/img/properties/7/2.webp', alt: 'Curated boucle living seating suite', ratio: 'wide', span: 'ws-hp-tile--wide' },
  { id: 's1-06', src: '/img/properties/2/3.webp', alt: 'Architectural hallway perspective', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-07', src: '/img/properties/3/4.webp', alt: 'Illuminated arched mirror and lattice', ratio: 'square', span: 'ws-hp-tile--sq' },
  { id: 's1-08', src: '/img/properties/7/3.webp', alt: 'Monolith media wall and marble island', ratio: 'wide', span: 'ws-hp-tile--wide' },
  { id: 's1-09', src: '/img/properties/2/4.webp', alt: 'Staircase and dining elevation', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-10', src: '/img/properties/2/5.webp', alt: 'Muted beige wardrobe and vanity corner', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-11', src: '/img/properties/7/4.webp', alt: 'Smoked-glass pantry and culinary suite', ratio: 'wide', span: 'ws-hp-tile--wide' },
  { id: 's1-12', src: '/img/properties/3/5.webp', alt: 'Soft taupe suite with monochrome backdrop', ratio: 'square', span: 'ws-hp-tile--sq' },
  { id: 's1-13', src: '/img/properties/2/6.webp', alt: 'Full-height lit wardrobe mirror bedroom', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-14', src: '/img/properties/7/5.webp', alt: 'Dark stone kitchen splashback and island', ratio: 'wide', span: 'ws-hp-tile--wide' },
  { id: 's1-15', src: '/img/properties/2/7.webp', alt: 'Bespoke living room seating axis', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-16', src: '/img/properties/3/9.webp', alt: 'Timber wardrobe elevation in neutral suite', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-17', src: '/img/properties/7/6.webp', alt: 'Contemporary residence dining alcove', ratio: 'wide', span: 'ws-hp-tile--wide' },
  { id: 's1-18', src: '/img/properties/2/8.webp', alt: 'Pill-shaped brass mirror dining gallery', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-19', src: '/img/properties/2/9.webp', alt: 'Integrated architectural lighting bedroom', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-20', src: '/img/properties/7/7.webp', alt: 'Open-plan living room textures', ratio: 'wide', span: 'ws-hp-tile--wide' },
  { id: 's1-21', src: '/img/properties/2/10.webp', alt: 'Neutral guest suite joinery details', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-22', src: '/img/properties/3/10.webp', alt: 'Minimal wainscot wall paneling suite', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-23', src: '/img/properties/7/8.webp', alt: 'Bronze fretwork screen and halo vanity', ratio: 'wide', span: 'ws-hp-tile--wide' },
  { id: 's1-24', src: '/img/properties/2/11.webp', alt: 'Soft plastered interior passage', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-25', src: '/img/properties/2/12.webp', alt: 'Backlit vertical fluted headboard', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-26', src: '/img/properties/7/9.webp', alt: 'Warm marble dining vignette', ratio: 'wide', span: 'ws-hp-tile--wide' },
  { id: 's1-27', src: '/img/properties/2/13.webp', alt: 'Clean residential interior storage', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-28', src: '/img/properties/3/11.webp', alt: 'Framed bedroom wall joinery', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-29', src: '/img/properties/2/14.webp', alt: 'Timber-accented lounge space', ratio: 'landscape', span: 'ws-hp-tile--std' },
  { id: 's1-30', src: '/img/properties/2/15.webp', alt: 'Refined monochrome architectural study', ratio: 'landscape', span: 'ws-hp-tile--std' },
];

/* ==========================================================================
   SECTION 02 — Interactive Image-Changing Collection (18 Unique Images)
   Clicking or tapping any image cycles smoothly through its curated sequence.
   ========================================================================== */
const SECTION_02_SLOTS: InteractiveSlot[] = [
  {
    id: 's2-slot-0',
    ratio: 'landscape',
    slotClass: 'ws-int-slot--hero',
    images: [
      { src: '/img/properties/2/16.webp', alt: 'Minimal interior lounge framing' },
      { src: '/img/properties/3/12.webp', alt: 'Layered plaster molding elevation' },
      { src: '/img/properties/5/8.webp', alt: 'Warm upholstered living nook' },
    ],
  },
  {
    id: 's2-slot-1',
    ratio: 'square',
    slotClass: 'ws-int-slot--sq-top',
    images: [
      { src: '/img/properties/5/11.webp', alt: 'Textured botanical wall headboard' },
      { src: '/img/properties/3/6.webp', alt: 'Architectural vanity geometry' },
      { src: '/img/properties/3/14.webp', alt: 'Soft neutral suite joinery' },
    ],
  },
  {
    id: 's2-slot-2',
    ratio: 'wide',
    slotClass: 'ws-int-slot--wide-mid',
    images: [
      { src: '/img/properties/7/10.webp', alt: 'Integrated kitchen millwork and appliances' },
      { src: '/img/properties/7/11.webp', alt: 'Contemporary dining and kitchen flow' },
      { src: '/img/properties/7/13.webp', alt: 'Modern living suite daylight view' },
    ],
  },
  {
    id: 's2-slot-3',
    ratio: 'cinema',
    slotClass: 'ws-int-slot--cin-left',
    images: [
      { src: '/img/properties/9/1.webp', alt: 'Sage workspace paneling and arched glass' },
      { src: '/img/properties/9/2.webp', alt: 'Clean architectural workstation bay' },
      { src: '/img/properties/9/4.webp', alt: 'Warm studio conference backdrop' },
    ],
  },
  {
    id: 's2-slot-4',
    ratio: 'landscape',
    slotClass: 'ws-int-slot--land-bot',
    images: [
      { src: '/img/properties/2/17.webp', alt: 'Subtle stone surfaces and ceiling light' },
      { src: '/img/properties/3/13.webp', alt: 'Warm wood shelving detail' },
      { src: '/img/properties/5/9.webp', alt: 'Contemporary lounge seating composition' },
    ],
  },
  {
    id: 's2-slot-5',
    ratio: 'square',
    slotClass: 'ws-int-slot--sq-bot',
    images: [
      { src: '/img/properties/3/16.webp', alt: 'Corner oak wardrobe with brass strip' },
      { src: '/img/properties/5/24.webp', alt: 'Minimal bedroom cabinetry and warm globe' },
      { src: '/img/properties/5/25.webp', alt: 'Fluted beige headboard and woven pendant' },
    ],
  },
];

/* ==========================================================================
   SECTION 03 — Creative Asymmetric Masonry Collection (14 Unique Images)
   ========================================================================== */
const SECTION_03_MASONRY: GalleryPhoto[] = [
  { id: 's3-01', src: '/img/properties/3/7.webp', alt: 'Arched fluted dark oak pooja doors', ratio: 'portrait', span: 'ws-m3-tile--p1' },
  { id: 's3-02', src: '/img/properties/7/14.webp', alt: 'Continuous architectural ceiling and living lounge', ratio: 'wide', span: 'ws-m3-tile--w1' },
  { id: 's3-03', src: '/img/properties/3/18.webp', alt: 'Bespoke neutral timber dressing nook', ratio: 'square', span: 'ws-m3-tile--s1' },
  { id: 's3-04', src: '/img/properties/2/18.webp', alt: 'Warm living and dining circulation', ratio: 'landscape', span: 'ws-m3-tile--l1' },
  { id: 's3-05', src: '/img/properties/3/8.webp', alt: 'Full-height arched brass vanity mirror', ratio: 'portrait', span: 'ws-m3-tile--p2' },
  { id: 's3-06', src: '/img/properties/9/5.webp', alt: 'Classic molded mint workspace elevation', ratio: 'cinema', span: 'ws-m3-tile--c1' },
  { id: 's3-07', src: '/img/properties/5/3.webp', alt: 'Cove-lit handleless bedroom wardrobes', ratio: 'square', span: 'ws-m3-tile--s2' },
  { id: 's3-08', src: '/img/properties/5/20.webp', alt: 'Backlit honey-onyx architectural niche', ratio: 'portrait', span: 'ws-m3-tile--p3' },
  { id: 's3-09', src: '/img/properties/7/15.webp', alt: 'Smoked glass wardrobe and linen drapery', ratio: 'wide', span: 'ws-m3-tile--w2' },
  { id: 's3-10', src: '/img/properties/5/4.webp', alt: 'Clean interior joinery detail', ratio: 'square', span: 'ws-m3-tile--s3' },
  { id: 's3-11', src: '/img/properties/3/15.webp', alt: 'French wainscoting master suite', ratio: 'landscape', span: 'ws-m3-tile--l2' },
  { id: 's3-12', src: '/img/properties/5/29.webp', alt: 'Sculpted room composition and warm light', ratio: 'square', span: 'ws-m3-tile--s4' },
  { id: 's3-13', src: '/img/properties/9/6.webp', alt: 'Geometric acoustic lounge paneling', ratio: 'cinema', span: 'ws-m3-tile--c2' },
  { id: 's3-14', src: '/img/properties/7/16.webp', alt: 'Refined stone flooring and architectural volume', ratio: 'wide', span: 'ws-m3-tile--w3' },
];

/* ==========================================================================
   SECTION 04 — Full-Width Cinematic Collection (6 Unique Images)
   ========================================================================== */
const SECTION_04_CINEMA: CinematicPanel[] = [
  { id: 's4-01', src: '/img/carousel-4.webp', alt: 'Walnut ceiling slats and bronze chandelier lounge', ratio: 'wide', panelClass: 'ws-cin-panel--full' },
  { id: 's4-02', src: '/img/properties/7/17.webp', alt: 'Contemporary residence dining vista', ratio: 'wide', panelClass: 'ws-cin-panel--inset-left' },
  { id: 's4-03', src: '/img/properties/9/3.webp', alt: 'Executive timber office with arched opening', ratio: 'cinema', panelClass: 'ws-cin-panel--inset-right' },
  { id: 's4-04', src: '/img/properties/5/26.webp', alt: 'Contoured timber soffit media living room', ratio: 'wide', panelClass: 'ws-cin-panel--full' },
  { id: 's4-05', src: '/img/properties/7/12.webp', alt: 'Porous travertine wall and brass sculpture', ratio: 'wide', panelClass: 'ws-cin-panel--framed' },
  { id: 's4-06', src: '/img/carousel-5.webp', alt: 'Curved sofa against serene arched backdrop', ratio: 'wide', panelClass: 'ws-cin-panel--full' },
];

/* ==========================================================================
   SECTION 05 — Layered / Overlapping Collection (8 Unique Images)
   ========================================================================== */
const SECTION_05_CLUSTER_A: OverlapPlate[] = [
  { id: 's5-a1', src: '/img/carousel-6.webp', alt: 'Warm walnut bedroom desk and headboard', ratio: 'wide', layerClass: 'ws-ov-plate--base' },
  { id: 's5-a2', src: '/img/properties/5/5.webp', alt: 'Tailored square residential interior composition', ratio: 'square', layerClass: 'ws-ov-plate--front-left' },
  { id: 's5-a3', src: '/img/carousel-8.webp', alt: 'Minimal stone vanity basin and halo light', ratio: 'landscape', layerClass: 'ws-ov-plate--float-right' },
  { id: 's5-a4', src: '/img/properties/9/7.webp', alt: 'Studio interior paneling and workspace light', ratio: 'cinema', layerClass: 'ws-ov-plate--sub-right' },
];

const SECTION_05_CLUSTER_B: OverlapPlate[] = [
  { id: 's5-b1', src: '/img/carousel-7.webp', alt: 'Architectural kitchen crockery showcase', ratio: 'wide', layerClass: 'ws-ov-plate--b-base' },
  { id: 's5-b2', src: '/img/properties/3/20.webp', alt: 'Balanced timber wardrobe elevation', ratio: 'square', layerClass: 'ws-ov-plate--b-top-left' },
  { id: 's5-b3', src: '/img/properties/3/22.webp', alt: 'Sunlit waterfront living with fluted partition', ratio: 'landscape', layerClass: 'ws-ov-plate--b-low-right' },
  { id: 's5-b4', src: '/img/properties/5/30.webp', alt: 'Muted residential craft detail', ratio: 'square', layerClass: 'ws-ov-plate--b-float' },
];

export function GalleryPage() {
  useDocumentTitle(
    'Gallery | Architecture & Interior Design Projects – White Space',
    'Explore the White Space gallery featuring curated architectural spaces and bespoke interior photography.',
    {
      canonicalPath: '/gallery',
      ogImage: '/img/properties/7/1.webp',
      ogType: 'website',
    },
  );

  const pageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  // Interactive cycling state for each Section 02 slot
  const [slotSteps, setSlotSteps] = useState<number[]>(() => SECTION_02_SLOTS.map(() => 0));
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Master sequence of non-cycling frames for minimalist image-only lightbox
  const lightboxFrames = useMemo(
    () => [
      ...SECTION_01_PHOTOS,
      ...SECTION_03_MASONRY,
      ...SECTION_04_CINEMA,
      ...SECTION_05_CLUSTER_A,
      ...SECTION_05_CLUSTER_B,
    ],
    [],
  );

  const lightboxMap = useMemo(() => {
    const map = new Map<string, number>();
    lightboxFrames.forEach((item, idx) => map.set(item.id, idx));
    return map;
  }, [lightboxFrames]);

  const openLightbox = (id: string) => {
    const idx = lightboxMap.get(id);
    if (idx !== undefined) setLightboxIdx(idx);
  };

  const cycleSectionTwoSlot = (slotIdx: number) => {
    setSlotSteps((prev) =>
      prev.map((step, i) => (i === slotIdx ? step + 1 : step)),
    );
  };

  // GSAP scroll choreography for Sections 01, 03, 04, and 05
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // Style 1: Homepage-style staggered card fade & subtle scale reveal
      gsap.utils.toArray<HTMLElement>('.ws-hp-tile').forEach((tile, idx) => {
        const tween = gsap.fromTo(
          tile,
          { opacity: 0, y: 26, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            delay: (idx % 4) * 0.055,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: tile,
              start: 'top 92%',
              once: true,
            },
          },
        );
        const rect = tile.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          tween.play(0);
        }
      });

      // Style 2 wrapper entrance for Section 02 slots
      gsap.utils.toArray<HTMLElement>('.ws-int-slot').forEach((slot, idx) => {
        gsap.fromTo(
          slot,
          { opacity: 0, y: 30, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            delay: (idx % 3) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.ws-gal-interactive',
              start: 'top 82%',
              once: true,
            },
          },
        );
      });

      // Style 3: Section 03 Creative Masonry alternating clip-path + drift
      gsap.utils.toArray<HTMLElement>('.ws-m3-tile').forEach((tile, idx) => {
        const dirs = [
          { clipFrom: 'inset(0% 100% 0% 0%)', x: -20, y: 12 },
          { clipFrom: 'inset(100% 0% 0% 0%)', x: 0, y: 28 },
          { clipFrom: 'inset(0% 0% 0% 100%)', x: 20, y: 12 },
          { clipFrom: 'inset(0% 0% 100% 0%)', x: 0, y: -22 },
        ];
        const cfg = dirs[idx % dirs.length];
        gsap.fromTo(
          tile,
          { clipPath: cfg.clipFrom, opacity: 0, x: cfg.x, y: cfg.y },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: tile,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });

      // Style 4: Section 04 Full-Width Cinematic curtain reveal + scrubbed scale & parallax
      gsap.utils.toArray<HTMLElement>('.ws-cin-panel').forEach((panel) => {
        const mask = panel.querySelector('.ws-cin-panel__mask');
        const img = panel.querySelector('.ws-cin-panel__img');

        if (mask) {
          gsap.fromTo(
            mask,
            { clipPath: 'inset(9% 3% 9% 3%)', opacity: 0.25 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 1.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: panel,
                start: 'top 85%',
                once: true,
              },
            },
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -5, scale: 1.11 },
            {
              yPercent: 5,
              scale: 1.05,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      });

      // Style 5: Section 05 Layered / Overlapping multi-direction entrance + subtle depth scrub
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.utils.toArray<HTMLElement>('.ws-ov-cluster').forEach((cluster) => {
          const plates = cluster.querySelectorAll('.ws-ov-plate');
          plates.forEach((plate, idx) => {
            const offsets = [
              { x: -32, y: 20, scale: 0.97 },
              { x: -16, y: 46, scale: 0.94 },
              { x: 34, y: -22, scale: 0.95 },
              { x: 24, y: 34, scale: 0.96 },
            ];
            const o = offsets[idx % offsets.length];
            gsap.fromTo(
              plate,
              { opacity: 0, x: o.x, y: o.y, scale: o.scale },
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.95,
                delay: idx * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: cluster,
                  start: 'top 80%',
                  once: true,
                },
              },
            );
          });

          cluster
            .querySelectorAll('.ws-ov-plate--front-left, .ws-ov-plate--b-top-left, .ws-ov-plate--b-float')
            .forEach((floatingPlate) => {
              gsap.to(floatingPlate, {
                y: -26,
                ease: 'none',
                scrollTrigger: {
                  trigger: cluster,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              });
            });

          cluster
            .querySelectorAll('.ws-ov-plate--float-right, .ws-ov-plate--b-low-right')
            .forEach((floatingPlate) => {
              gsap.to(floatingPlate, {
                y: 22,
                ease: 'none',
                scrollTrigger: {
                  trigger: cluster,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              });
            });
        });
      });

      mm.add('(max-width: 767px)', () => {
        gsap.utils.toArray<HTMLElement>('.ws-ov-plate').forEach((plate) => {
          gsap.fromTo(
            plate,
            { opacity: 0, y: 24, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.78,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: plate,
                start: 'top 88%',
                once: true,
              },
            },
          );
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Lightbox keyboard & scroll lock
  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % lightboxFrames.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + lightboxFrames.length) % lightboxFrames.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, lightboxFrames.length]);

  const activeLightboxPhoto = lightboxIdx !== null ? lightboxFrames[lightboxIdx] : null;

  return (
    <div className="ws-gal-page" ref={pageRef}>
      {/* SECTION 01 — Homepage-Style Project Gallery (30 Images) */}
      <section className="ws-gal-sec1" aria-label="Primary architectural exhibition">
        <div className="container">
          <div className="ws-hp-grid">
            {SECTION_01_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                className={`ws-hp-tile ${photo.span ?? ''} ws-ratio-${photo.ratio}`}
                onClick={() => openLightbox(photo.id)}
                aria-label={photo.alt}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={idx < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02 — Interactive Image-Changing Collection (18 Images across 6 Slots) */}
      <section className="ws-gal-interactive" aria-label="Interactive architectural collection">
        <div className="container">
          <div className="ws-int-board">
            {SECTION_02_SLOTS.map((slot, sIdx) => {
              const step = slotSteps[sIdx] ?? 0;
              const currentImg = slot.images[step % slot.images.length];
              return (
                <button
                  key={slot.id}
                  type="button"
                  className={`ws-int-slot ${slot.slotClass} ws-ratio-${slot.ratio}`}
                  onClick={() => cycleSectionTwoSlot(sIdx)}
                  aria-label={currentImg.alt}
                >
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.img
                      key={`${slot.id}-${step % slot.images.length}`}
                      src={currentImg.src}
                      alt={currentImg.alt}
                      className="ws-int-slot__img"
                      loading="lazy"
                      decoding="async"
                      initial={{ opacity: 0, scale: 1.08, clipPath: 'inset(0% 0% 10% 0%)' }}
                      animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — Creative Asymmetric Masonry Collection (14 Images) */}
      <section className="ws-gal-masonry" aria-label="Asymmetric masonry collection">
        <div className="container">
          <div className="ws-m3-grid">
            {SECTION_03_MASONRY.map((photo) => (
              <button
                key={photo.id}
                type="button"
                className={`ws-m3-tile ${photo.span ?? ''} ws-ratio-${photo.ratio}`}
                onClick={() => openLightbox(photo.id)}
                aria-label={photo.alt}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — Full-Width Cinematic Collection (6 Large Panels) */}
      <section className="ws-gal-cinema" aria-label="Cinematic architectural panels">
        <div className="ws-cin-stack">
          {SECTION_04_CINEMA.map((panel) => (
            <div key={panel.id} className={`ws-cin-panel ${panel.panelClass}`}>
              <button
                type="button"
                className={`ws-cin-panel__mask ws-ratio-${panel.ratio}`}
                onClick={() => openLightbox(panel.id)}
                aria-label={panel.alt}
              >
                <img
                  src={panel.src}
                  alt={panel.alt}
                  className="ws-cin-panel__img"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 05 — Layered / Overlapping Image Collection (8 Images) */}
      <section className="ws-gal-overlap" aria-label="Layered architectural compositions">
        <div className="container">
          <div className="ws-ov-cluster ws-ov-cluster--a">
            {SECTION_05_CLUSTER_A.map((plate) => (
              <figure key={plate.id} className={`ws-ov-plate ${plate.layerClass}`}>
                <button
                  type="button"
                  className={`ws-ov-plate__btn ws-ratio-${plate.ratio}`}
                  onClick={() => openLightbox(plate.id)}
                  aria-label={plate.alt}
                >
                  <img
                    src={plate.src}
                    alt={plate.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </figure>
            ))}
          </div>

          <div className="ws-ov-cluster ws-ov-cluster--b">
            {SECTION_05_CLUSTER_B.map((plate) => (
              <figure key={plate.id} className={`ws-ov-plate ${plate.layerClass}`}>
                <button
                  type="button"
                  className={`ws-ov-plate__btn ws-ratio-${plate.ratio}`}
                  onClick={() => openLightbox(plate.id)}
                  aria-label={plate.alt}
                >
                  <img
                    src={plate.src}
                    alt={plate.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Minimalist Image-Only Lightbox (Zero Text) */}
      {activeLightboxPhoto && lightboxIdx !== null && (
        <div
          className="ws-img-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.alt}
          data-lenis-prevent=""
          onClick={() => setLightboxIdx(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) < 42) return;
            if (delta < 0) {
              setLightboxIdx((lightboxIdx + 1) % lightboxFrames.length);
            } else {
              setLightboxIdx((lightboxIdx - 1 + lightboxFrames.length) % lightboxFrames.length);
            }
          }}
        >
          <button
            type="button"
            className="ws-img-lightbox__close"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            className="ws-img-lightbox__nav ws-img-lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + lightboxFrames.length) % lightboxFrames.length);
            }}
            aria-label="Previous"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="ws-img-lightbox__frame" onClick={(e) => e.stopPropagation()}>
            <img src={activeLightboxPhoto.src} alt={activeLightboxPhoto.alt} />
          </div>

          <button
            type="button"
            className="ws-img-lightbox__nav ws-img-lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % lightboxFrames.length);
            }}
            aria-label="Next"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
