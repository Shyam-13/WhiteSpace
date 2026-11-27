import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_CONTENT, FOUNDER_CONTENT, PILLARS } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './AboutPage.css';

gsap.registerPlugin(ScrollTrigger);

export function AboutPage() {
  useDocumentTitle(
    'About Studio — WHITE SPACE | Design and Build',
    'Learn about WHITE SPACE — Design and Build and its founder: over 10+ years delivering modern architecture, interior design, and turnkey execution.'
  );

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.js-about-reveal').forEach((el) => {
        const tween = gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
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
    }, ref);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 340);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={ref} className="ws-page ws-about-page">
      <section className="ws-page-hero">
        <div className="container">
          <span className="eyebrow">About WHITE SPACE</span>
          <h1 className="display-xl ws-page-hero__title">
            {ABOUT_CONTENT.headline}
          </h1>
          <p className="lead-copy ws-page-hero__lead">
            For over 10+ years, WHITE SPACE has partnered with homeowners, businesses, and communities to shape spaces defined by light, structural clarity, and durability.
          </p>
        </div>
      </section>

      {/* Studio Story — Editorial Split & Diptych */}
      <section className="ws-about-story">
        <div className="container">
          <div className="ws-about-story__head js-about-reveal">
            <div>
              <span className="eyebrow">Practice &amp; Ethos</span>
              <h2 className="display-md ws-about-story__subhead">
                Where Engineering Discipline Meets Editorial Restraint
              </h2>
            </div>

            <div className="ws-about-story__stats">
              <div>
                <span className="font-display ws-about-story__stat-num">10+</span>
                <span className="ws-about-story__stat-label">Years of Practice</span>
              </div>
              <div>
                <span className="font-display ws-about-story__stat-num">5.0</span>
                <span className="ws-about-story__stat-label">Client Rating</span>
              </div>
              <div>
                <span className="font-display ws-about-story__stat-num">Turnkey</span>
                <span className="ws-about-story__stat-label">Design &amp; Build</span>
              </div>
            </div>
          </div>

          <div className="ws-about-story__grid">
            <div className="ws-about-story__media image-frame js-about-reveal">
              <img
                src={ABOUT_CONTENT.images[0]}
                alt="WHITE SPACE residential staircase and interior architecture"
              />
            </div>

            <div className="ws-about-story__copy js-about-reveal">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx} className="lead-copy ws-about-story__p">
                  {p}
                </p>
              ))}

              <div className="ws-about-story__detail-img image-frame">
                <img
                  src={ABOUT_CONTENT.images[1]}
                  alt="WHITE SPACE stone cladding and bespoke lighting detail"
                  loading="lazy"
                />
              </div>

              <div className="ws-about-story__cta">
                <Link to="/projects" className="btn-editorial btn-editorial--solid">
                  <span>Explore Portfolio</span>
                  <ArrowUpRight className="btn-arrow" size={16} />
                </Link>
                <Link to="/contact" className="btn-editorial">
                  <span>Start a Project</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Founder Section */}
      <section className="ws-founder" aria-label="About the Founder">
        <div className="container ws-founder__grid">
          <div className="ws-founder__visual js-about-reveal">
            <div className="ws-founder__frame image-frame">
              <img
                src={FOUNDER_CONTENT.image}
                alt={`${FOUNDER_CONTENT.name} — ${FOUNDER_CONTENT.role} avatar portrait`}
                loading="lazy"
              />
            </div>
            <div className="ws-founder__badge">
              <strong className="font-display">{FOUNDER_CONTENT.name}</strong>
              <span>{FOUNDER_CONTENT.role}</span>
            </div>
          </div>

          <div className="ws-founder__copy js-about-reveal">
            <span className="eyebrow">{FOUNDER_CONTENT.eyebrow}</span>
            <h2 className="display-lg ws-founder__title">{FOUNDER_CONTENT.headline}</h2>

            <blockquote className="ws-founder__quote font-display">
              “{FOUNDER_CONTENT.quote}”
            </blockquote>

            {FOUNDER_CONTENT.paragraphs.map((text, idx) => (
              <p key={idx} className="lead-copy ws-founder__p">
                {text}
              </p>
            ))}

            <div className="ws-founder__specs">
              {FOUNDER_CONTENT.highlights.map((item) => (
                <div key={item.label} className="ws-founder__spec">
                  <span className="ws-founder__spec-label">{item.label}</span>
                  <span className="ws-founder__spec-val">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose WHITE SPACE */}
      <section className="ws-about-trust">
        <div className="container ws-about-trust__grid">
          <div className="js-about-reveal">
            <span className="eyebrow">{ABOUT_CONTENT.trustEyebrow}</span>
            <h2 className="display-lg ws-about-trust__title">{ABOUT_CONTENT.trustHeadline}</h2>
            <p className="lead-copy ws-about-trust__lead">{ABOUT_CONTENT.trustLead}</p>

            <div className="ws-about-trust__list">
              {PILLARS.map((item) => (
                <div key={item.number} className="ws-about-trust__item">
                  <span className="ws-about-trust__num">{item.number}</span>
                  <div>
                    <h3 className="font-display">{item.title}</h3>
                    <p>{item.aboutSummary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ws-about-trust__canvas-card js-about-reveal">
            <div className="ws-about-trust__photo image-frame">
              <img
                src="/img/carousel-4.webp"
                alt="WHITE SPACE material craft and interior elevation"
                loading="lazy"
              />
            </div>
            <div className="ws-about-trust__caption">
              <span>Material &amp; Spatial Detailing</span>
              <span>WHITE SPACE · Design &amp; Build</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
