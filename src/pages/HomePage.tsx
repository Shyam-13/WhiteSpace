import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { ABOUT_CONTENT, COMPANY_INFO, SERVICES } from '../data/siteData';
import { ProjectRecord, loadPortfolioData } from '../data/portfolio';
import { HeroCinematic } from '../components/HeroCinematic';
import { CircularPerspectives } from '../components/CircularPerspectives';
import { ClientVoicesGallery } from '../components/ClientVoicesGallery';
import { MobilePortfolioShowcase } from '../components/MobilePortfolioShowcase';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  ready?: boolean;
}

export function HomePage({ ready = true }: HomePageProps) {
  useDocumentTitle(
    'White Space | Architecture & Interior Designers in Rajkot',
    'White Space offers architecture, interior design, civil construction and turnkey solutions in Rajkot, Gujarat. From planning to execution, we bring your vision to life.',
    {
      canonicalPath: '/',
      ogImage: '/img/carousel-4.webp',
      ogType: 'website',
    }
  );

  const pageRef = useRef<HTMLDivElement>(null);

  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [mobileAccordionIdx, setMobileAccordionIdx] = useState<number | null>(0);

  useEffect(() => {
    loadPortfolioData()
      .then((data) => setProjects(data.projects))
      .catch(() => setProjects([]));
  }, []);

  // LocalBusiness ArchitecturalFirm JSON-LD for local search visibility in Rajkot, Gujarat
  useEffect(() => {
    const origin = window.location.origin;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ArchitecturalFirm',
      name: 'WHITE SPACE — Design and Build',
      alternateName: 'Aarambh Consulting Engineering',
      foundingDate: '2018',
      description:
        'White Space offers architecture, interior design, civil construction and turnkey solutions in Rajkot, Gujarat.',
      url: origin,
      image: `${origin}/img/carousel-4.webp`,
      telephone: COMPANY_INFO.phone,
      email: COMPANY_INFO.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          '1st floor, Akshar Heights, 120, opp. Pedak Road, 2-Gandhi Smruti Society, Patel Nagar, Arya Nagar',
        addressLocality: 'Rajkot',
        addressRegion: 'Gujarat',
        postalCode: '360003',
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'Place',
        name: 'Rajkot, Gujarat',
      },
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'ws-home-structured-data';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.getElementById('ws-home-structured-data')?.remove();
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.js-reveal-up').forEach((el) => {
        const tween = gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              end: 'bottom 2%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94 && rect.bottom > window.innerHeight * 0.02) {
          tween.play(0);
        }
      });

      gsap.utils.toArray<HTMLElement>('.js-stagger-group').forEach((group) => {
        const items = group.querySelectorAll('.js-stagger-item');
        if (!items.length) return;
        const tween = gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: group,
              start: 'top 92%',
              end: 'bottom 2%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
        const rect = group.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > window.innerHeight * 0.02) {
          tween.play(0);
        }
      });

      gsap.utils.toArray<HTMLElement>('.js-count-num').forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const decimals = Number(el.dataset.decimals || 0);
        const suffix = el.dataset.suffix || '';
        const runCount = () => {
          const counter = { val: 0 };
          gsap.to(counter, {
            val: target,
            duration: 1.45,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
            },
          });
        };
        ScrollTrigger.create({
          trigger: el,
          start: 'top 94%',
          end: 'bottom 2%',
          onEnter: runCount,
          onEnterBack: runCount,
        });
      });

      gsap.utils.toArray<HTMLElement>('.js-rule-draw').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 1.0,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: rule,
              start: 'top 94%',
              end: 'bottom 2%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });

      // Clean container-only clip-path reveal (no competing scale/scrub transforms on inner <img>)
      gsap.utils.toArray<HTMLElement>('.js-clip-reveal').forEach((el) => {
        const clipTween = gsap.fromTo(
          el,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.25 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: 'bottom 2%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > window.innerHeight * 0.02) {
          clipTween.play(0);
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, [projects.length]);

  const featuredProjects = projects.slice(0, 6);
  const activeService = SERVICES[activeServiceIdx];

  const handleServiceSelect = (idx: number) => {
    setActiveServiceIdx(idx);
    setMobileAccordionIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <div ref={pageRef} className="ws-home">
      {/* 1. Cinematic Slow-Zoom Architectural Hero */}
      <HeroCinematic ready={ready} />

      {/* 2. Brand Introduction Strip */}
      <section id="studio-intro" className="ws-intro-band">
        <div className="container">
          <div className="ws-intro-band__grid js-reveal-up">
            <div>
              <span className="eyebrow">Architecture | Interior | Civil Works · Rajkot, Gujarat</span>
              <h2 className="display-md ws-intro-band__lead">
                One Team. One Vision. Complete Execution. Turnkey Solutions from architectural planning &amp; design to final handover.
              </h2>
            </div>
            <div className="ws-intro-band__facts">
              <div className="ws-stat">
                <span
                  className="ws-stat__num font-display js-count-num"
                  data-target="50"
                  data-decimals="0"
                  data-suffix="+"
                >
                  50+
                </span>
                <span className="ws-stat__label">Projects Completed</span>
              </div>
              <div className="ws-stat">
                <span
                  className="ws-stat__num font-display js-count-num"
                  data-target="5"
                  data-decimals="1"
                >
                  5.0
                </span>
                <span className="ws-stat__label">Client Satisfaction</span>
              </div>
              <div className="ws-stat">
                <span
                  className="ws-stat__num font-display js-count-num"
                  data-target={8}
                  data-decimals="0"
                  data-suffix="+"
                >
                  8+
                </span>
                <span className="ws-stat__label">Years Since 2018</span>
              </div>
            </div>
          </div>
          <div className="ws-intro-band__rule js-rule-draw" />
        </div>
      </section>

      {/* 3. Selected Projects — Stable Asymmetric Editorial Grid */}
      <section className="ws-selected">
        <div className="container">
          <div className="ws-section-head js-reveal-up">
            <div>
              <span className="eyebrow">Selected Portfolio · Rajkot, Gujarat</span>
              <h2 className="display-lg ws-section-title">Architecture, Interior Design &amp; Built Works</h2>
            </div>
            <Link to="/projects" className="btn-editorial" data-cursor="ALL">
              <span>View All Projects</span>
              <ArrowUpRight className="btn-arrow" size={16} strokeWidth={1.6} />
            </Link>
          </div>

          <div className="ws-selected__grid">
            {featuredProjects.map((project, index) => (
              <Link
                key={project.propertyID}
                to={`/projects/${project.slug}`}
                className={`ws-project-card ws-project-card--slot-${index} js-reveal-up`}
                data-cursor="VIEW"
              >
                <div className="ws-project-card__media image-frame js-clip-reveal">
                  <img
                    src={project.mainImagePath}
                    alt={`${project.displayTitle} — Architecture and interior design by White Space in Rajkot`}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className="ws-project-card__badge">{project.categoryName}</span>
                </div>
                <div className="ws-project-card__meta">
                  <div>
                    <h3 className="ws-project-card__title">{project.displayTitle}</h3>
                    <p className="ws-project-card__sub">{project.propertyType}</p>
                  </div>
                  <span className="ws-project-card__count">
                    {project.gallery.length} Frames <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Dedicated Immersive Horizontal Mobile Showcase (< 768px) */}
        <MobilePortfolioShowcase projects={featuredProjects} />
      </section>

      {/* 4. Curated Perspectives — Panoramic Curved Architectural Image Gallery */}
      <CircularPerspectives />

      {/* 5. About WHITE SPACE — Editorial Split Composition */}
      <section className="ws-about-band">
        <div className="container">
          <div className="ws-about-band__top js-reveal-up">
            <div className="ws-about-band__headline-col">
              <span className="eyebrow">{ABOUT_CONTENT.eyebrow}</span>
              <h2 className="display-lg ws-about-band__title">{ABOUT_CONTENT.headline}</h2>
            </div>

            <div className="ws-about-band__story-col">
              {ABOUT_CONTENT.paragraphs.map((p, i) => (
                <p key={i} className="lead-copy ws-about-band__p">
                  {p}
                </p>
              ))}
              <div className="ws-about-band__cta-row">
                <Link to="/about" className="btn-editorial" data-cursor="STUDIO">
                  <span>Discover WHITE SPACE</span>
                  <ArrowUpRight className="btn-arrow" size={16} strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Services & Expertise — Desktop Spotlight + Mobile Accordion */}
      <section className="ws-services-band">
        <div className="container">
          <div className="ws-section-head js-reveal-up">
            <div>
              <span className="eyebrow">Architecture &amp; Interior Design Services</span>
              <h2 className="display-lg ws-section-title">Design, Civil Works &amp; Turnkey Execution in Rajkot</h2>
              <p className="ws-services-hint">
                Select any service to explore architectural planning, residential &amp; commercial interior design, civil construction services, and turnkey execution.
              </p>
            </div>
            <Link to="/services" className="btn-editorial">
              <span>Explore All Services</span>
              <ArrowUpRight className="btn-arrow" size={16} strokeWidth={1.6} />
            </Link>
          </div>

          <div className="ws-services-split">
            <div className="ws-services-list js-stagger-group">
              {SERVICES.map((srv, idx) => {
                const isDesktopActive = idx === activeServiceIdx;
                const isMobileOpen = idx === mobileAccordionIdx;
                return (
                  <div
                    key={srv.id}
                    className={`ws-service-item js-stagger-item ${isDesktopActive ? 'is-active' : ''} ${
                      isMobileOpen ? 'is-mobile-open' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleServiceSelect(idx)}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      className="ws-service-row"
                      aria-expanded={isMobileOpen}
                    >
                      <span className="ws-service-row__num">{srv.number}</span>
                      <div className="ws-service-row__main">
                        <div className="ws-service-row__top">
                          <h3 className="font-display">{srv.title}</h3>
                          <span className="ws-service-row__sub">{srv.subtitle}</span>
                        </div>
                        <p className="ws-service-row__desc">{srv.description}</p>
                      </div>
                      <span className="ws-service-row__indicator" aria-hidden="true">
                        <ArrowRight size={17} strokeWidth={1.5} className="ws-service-row__arrow-desktop" />
                        <ChevronDown size={18} strokeWidth={1.6} className="ws-service-row__chevron-mobile" />
                      </span>
                    </button>

                    {/* Mobile / Tablet Inline Accordion Content */}
                    <AnimatePresence initial={false}>
                      {isMobileOpen && (
                        <motion.div
                          className="ws-service-accordion"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="ws-service-accordion__inner">
                            <div className="ws-service-accordion__img image-frame">
                              <img src={srv.image} alt={srv.title} loading="lazy" />
                            </div>
                            <p className="ws-service-accordion__desc">{srv.description}</p>
                            <ul className="ws-services-preview__tags">
                              {srv.deliverables.map((d) => (
                                <li key={d}>{d}</li>
                              ))}
                            </ul>
                            <Link to={`/services#${srv.id}`} className="ws-service-accordion__cta">
                              <span>Inquire About {srv.title}</span>
                              <ArrowUpRight size={14} />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Desktop Sticky Spotlight Card */}
            <div className="ws-services-preview js-reveal-up">
              <div className="ws-services-preview__sticky">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    className="ws-services-preview__card"
                    initial={{ opacity: 0.35, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0.35, y: -6 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="ws-services-preview__frame image-frame">
                      <img src={activeService.image} alt={activeService.title} loading="lazy" />
                      <span className="ws-services-preview__badge">
                        {activeService.number} · {activeService.subtitle}
                      </span>
                    </div>

                    <div className="ws-services-preview__body">
                      <h3 className="font-display ws-services-preview__title">
                        {activeService.title}
                      </h3>
                      <p className="ws-services-preview__desc">{activeService.description}</p>

                      <ul className="ws-services-preview__tags">
                        {activeService.deliverables.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>

                      <Link
                        to={`/services#${activeService.id}`}
                        className="ws-services-preview__link"
                      >
                        <span>Explore {activeService.title}</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Client Voices — Curved Review Gallery + All Reviews Popup */}
      <ClientVoicesGallery />
    </div>
  );
}
