import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Box, Check } from 'lucide-react';
import { PILLARS, SERVICES } from '../data/siteData';
import { DesignPreviewModal } from '../components/DesignPreviewModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './ServicesPage.css';

gsap.registerPlugin(ScrollTrigger);

export function ServicesPage() {
  useDocumentTitle(
    'Services — WHITE SPACE | Design and Build',
    'Architecture, 3D animation walkthroughs, smart house planning, bespoke interior design, renovation, and turnkey construction by WHITE SPACE.'
  );

  const [previewOpen, setPreviewOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.js-srv-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'bottom 8%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="ws-page ws-services-page">
      <section className="ws-page-hero">
        <div className="container">
          <span className="eyebrow">WHITE SPACE Capabilities</span>
          <h1 className="display-xl ws-page-hero__title">
            Focused on Modern Architecture &amp; <em>Interior Design</em>
          </h1>
          <p className="lead-copy ws-page-hero__lead">
            Integrated architectural planning, 3D spatial visualization, interior detailing, and turnkey construction executed under one studio.
          </p>
        </div>
      </section>

      <section className="ws-srv-pillars">
        <div className="container">
          <div className="ws-pillars__grid">
            {PILLARS.map((pillar) => (
              <article key={pillar.number} className="ws-pillar-card js-srv-reveal">
                <span className="ws-pillar-card__num">{pillar.number}</span>
                <h2 className="ws-pillar-card__title font-display">{pillar.title}</h2>
                <p className="ws-pillar-card__desc">{pillar.serviceSummary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ws-srv-editorial">
        <div className="container">
          {SERVICES.map((srv, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={srv.id}
                id={srv.id}
                className={`ws-srv-spread js-srv-reveal ${reversed ? 'is-reversed' : ''}`}
              >
                <div className="ws-srv-spread__media image-frame">
                  <img src={srv.image} alt={srv.title} loading="lazy" />
                  <span className="ws-srv-spread__badge">{srv.number}</span>
                </div>

                <div className="ws-srv-spread__copy">
                  <span className="eyebrow">{srv.subtitle}</span>
                  <h2 className="display-lg ws-srv-spread__title">{srv.title}</h2>
                  <p className="lead-copy ws-srv-spread__desc">{srv.description}</p>

                  <ul className="ws-srv-spread__list">
                    {srv.deliverables.map((item) => (
                      <li key={item}>
                        <Check size={15} strokeWidth={1.8} className="ws-srv-spread__check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="ws-srv-spread__actions">
                    <Link to="/contact" className="btn-editorial">
                      <span>Inquire About {srv.title}</span>
                      <ArrowUpRight className="btn-arrow" size={16} />
                    </Link>
                    {srv.id === '3d-animation' && (
                      <button
                        type="button"
                        onClick={() => setPreviewOpen(true)}
                        className="btn-editorial btn-editorial--solid"
                      >
                        <Box size={15} />
                        <span>Launch Live 3D Preview</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <DesignPreviewModal open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </div>
  );
}
