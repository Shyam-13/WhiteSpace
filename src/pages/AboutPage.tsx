import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './AboutPage.css';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStage {
  number: string;
  title: string;
  description: string;
}

interface DifferenceFeature {
  number: string;
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

const APPROACH_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We study site conditions, lifestyle or workplace workflows, project budgets, and architectural goals across Rajkot, Gujarat.',
  },
  {
    number: '02',
    title: 'Architectural Planning & Design',
    description:
      'We craft detailed spatial plans, structural engineering layouts, 3D visuals, and bespoke interior material palettes.',
  },
  {
    number: '03',
    title: 'Construction & Execution',
    description:
      'Our in-house civil engineers and craft teams execute structural works, MEP services, and custom joinery with close site coordination.',
  },
  {
    number: '04',
    title: 'Turnkey Handover',
    description:
      'We inspect every surface, lighting fixture, and interior detail to deliver a ready-to-use space faithful to the approved design.',
  },
];

const DIFFERENCE_ITEMS: DifferenceFeature[] = [
  {
    number: '01',
    title: 'Unified Design & Build',
    description:
      'Architects, interior designers, and civil engineers collaborate under one roof — maintaining clear design intent from first sketch to handover.',
  },
  {
    number: '02',
    title: '50+ Projects Since 2018',
    description:
      'With roots established in 2018 as Aarambh Consulting Engineering, we bring proven experience across 50+ homes, bungalows, and offices.',
  },
  {
    number: '03',
    title: 'Turnkey Construction Solutions',
    description:
      'Single-point accountability across civil construction services, material sourcing, interior execution, and quality supervision.',
  },
  {
    number: '04',
    title: 'Built Around People',
    description:
      'Honest timelines, durable specifications, and personalized residential & commercial interior design tailored to Rajkot clients.',
  },
];

const ABOUT_FAQS: FaqItem[] = [
  {
    question: 'What services does White Space offer?',
    answer:
      'White Space offers comprehensive architecture & interior design in Rajkot, covering architectural planning & design, 3D visualization, residential & commercial interior design, structural civil construction services, renovation, and turnkey construction solutions.',
  },
  {
    question: 'Where is White Space located?',
    answer:
      'White Space is located at 1st floor, Akshar Heights, opp. Pedak Road, Arya Nagar, Rajkot, Gujarat (360003). We serve residential and commercial clients throughout Rajkot and surrounding areas across Gujarat.',
  },
  {
    question: 'What makes White Space different from other architecture and interior design firms?',
    answer:
      'Guided by our philosophy — "One Team. One Vision. Complete Execution." — our studio brings architectural design, interior planning, civil engineering, and on-site construction & execution together under a single coordinated team rather than splitting responsibility across disconnected vendors.',
  },
  {
    question: 'Does White Space provide turnkey construction solutions?',
    answer:
      'Yes. As an integrated design and build company, we deliver end-to-end turnkey construction solutions — handling soil and structural planning, civil construction, electrical and plumbing works, custom cabinetry, finishing, and final handover.',
  },
  {
    question: 'Does White Space work on residential and commercial projects?',
    answer:
      'Yes. We handle both residential & commercial interior design and architectural builds across Rajkot, Gujarat — including luxury flats, tenements, independent bungalows, corporate offices, retail spaces, and hospitality renovations.',
  },
  {
    question: 'When was White Space established?',
    answer:
      'The practice was established in 2018 in Rajkot as Aarambh Consulting Engineering. After building a strong civil engineering track record and completing 50+ projects, the studio evolved into White Space — Design and Build.',
  },
  {
    question: 'Why choose a design-and-build approach?',
    answer:
      'A design-and-build model eliminates gaps between paper drawings and site execution, gives homeowners and businesses a single point of contact, streamlines schedules and costs, and protects architectural quality at every build milestone.',
  },
];

export function AboutPage() {
  useDocumentTitle(
    'About White Space | Architecture & Interior Design in Rajkot',
    'Discover White Space, a Rajkot-based architecture, interior design and civil works firm offering integrated design and turnkey construction solutions since 2018.',
    {
      canonicalPath: '/about',
      ogImage: '/img/properties/7/1.webp',
      ogType: 'website',
    }
  );

  const pageRef = useRef<HTMLDivElement>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // LocalBusiness + FAQPage JSON-LD structured data
  useEffect(() => {
    const origin = window.location.origin;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ArchitecturalFirm',
          name: 'WHITE SPACE — Design and Build',
          alternateName: 'Aarambh Consulting Engineering',
          foundingDate: '2018',
          description:
            'Rajkot-based architecture, interior design and civil construction firm offering integrated architectural planning, residential and commercial interior design, and turnkey construction solutions since 2018.',
          url: `${origin}/about`,
          image: `${origin}/img/properties/7/1.webp`,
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
        },
        {
          '@type': 'FAQPage',
          mainEntity: ABOUT_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'ws-about-structured-data';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.getElementById('ws-about-structured-data')?.remove();
    };
  }, []);

  // Gentle scroll reveals & horizontal rule animations respecting prefers-reduced-motion
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.js-about-hero-in',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );

      gsap.utils.toArray<HTMLElement>('.js-about-reveal').forEach((el) => {
        const tween = gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'bottom 4%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
          tween.play(0);
        }
      });

      gsap.utils.toArray<HTMLElement>('.js-about-stage-group').forEach((group) => {
        const items = group.querySelectorAll('.js-about-stage-item');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, pageRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 320);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="ws-page ws-about-page">
      {/* SECTION 1 — Hero */}
      <section className="ws-about-hero" aria-labelledby="about-page-h1">
        <div className="ws-about-hero__media" aria-hidden="true">
          <img
            src="/img/properties/7/1.webp"
            alt="Architecture and interior design living space crafted by White Space in Rajkot, Gujarat"
            className="ws-about-hero__img"
            decoding="async"
          />
          <div className="ws-about-hero__scrim" />
        </div>

        <div className="container ws-about-hero__inner">
          <h1 id="about-page-h1" className="ws-about-hero__label js-about-hero-in">
            Architecture &amp; Interior Design in Rajkot
          </h1>
          <h2 className="display-xl ws-about-hero__title js-about-hero-in">
            One Team. One Vision. <em>Complete Execution.</em>
          </h2>
          <p className="ws-about-hero__lead js-about-hero-in">
            An integrated design and build company in Rajkot, Gujarat delivering architectural planning &amp; design, bespoke interiors, civil construction services, and turnkey execution since 2018.
          </p>
        </div>
      </section>

      {/* SECTION 2 — Our Story */}
      <section className="ws-about-story" aria-labelledby="about-story-h2">
        <div className="container">
          <div className="ws-about-story__grid">
            <div className="ws-about-story__content js-about-reveal">
              <span className="eyebrow">Our Story</span>
              <h2 id="about-story-h2" className="display-lg ws-about-story__heading">
                From Aarambh Consulting Engineering to <em>White Space.</em>
              </h2>

              <div className="ws-about-story__prose">
                <p>
                  White Space began its journey in 2018 in Rajkot, Gujarat as Aarambh Consulting Engineering, founded on a practical conviction: great architecture and reliable construction should never operate in silos.
                </p>
                <p>
                  With a deep foundation in civil construction services, we witnessed how fragmented workflows between standalone architects, interior designers in Rajkot, and separate site contractors often compromised timelines, budgets, and finished build quality.
                </p>
                <p>We built our practice around a unified alternative.</p>
                <p>
                  By integrating architectural planning &amp; design, residential &amp; commercial interior design, and disciplined construction &amp; execution under one roof, every project moves forward with cohesive clarity.
                </p>
                <p>
                  After successfully completing 50+ projects across Rajkot and Gujarat, our studio evolved into White Space — an architecture firm in Rajkot dedicated to turning client ideas into enduring built spaces through turnkey construction solutions.
                </p>
              </div>

              <div className="ws-about-story__links">
                <Link to="/services" className="btn-editorial">
                  <span>Explore Our Services</span>
                  <ArrowUpRight className="btn-arrow" size={16} strokeWidth={1.6} />
                </Link>
                <Link to="/projects" className="ws-about-inline-link">
                  <span>View Portfolio Works</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            <div className="ws-about-story__visual js-about-reveal">
              <div className="ws-about-story__frame image-frame">
                <img
                  src="/img/properties/2/4.webp"
                  alt="Residential interior staircase, brass mirror wall and dining design built in Rajkot by White Space"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="ws-about-milestones" aria-label="Studio Milestones">
                <div className="ws-about-milestone">
                  <span className="ws-about-milestone__value font-display">2018</span>
                  <span className="ws-about-milestone__label">Established in Rajkot, Gujarat</span>
                </div>
                <div className="ws-about-milestone">
                  <span className="ws-about-milestone__value font-display">50+</span>
                  <span className="ws-about-milestone__label">Turnkey Projects Completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Our Philosophy */}
      <section className="ws-about-philosophy" aria-labelledby="about-philosophy-h2">
        <div className="container">
          <header className="ws-about-philosophy__head js-about-reveal">
            <div>
              <span className="eyebrow">Our Philosophy</span>
              <h2 id="about-philosophy-h2" className="display-lg ws-about-philosophy__heading">
                One Team. One Vision. <em>Complete Execution.</em>
              </h2>
            </div>

            <div className="ws-about-philosophy__prose">
              <p>
                Every lasting space starts with understanding the lifestyle, culture, and daily rhythm of the people who will inhabit it.
              </p>
              <p>
                Whether crafting a serene family residence or a productive corporate office, our architecture &amp; interior design in Rajkot aligns aesthetic restraint with practical spatial planning and structural integrity.
              </p>
              <p>
                Because our designers and civil engineering teams collaborate continuously, material specifications, lighting layouts, and custom millwork are resolved early — protecting design intent all the way through construction &amp; execution.
              </p>
              <p>
                The result is residential &amp; commercial interior design that feels timeless, functional, and distinctly yours.
              </p>
            </div>
          </header>

          <div className="ws-about-philosophy__gallery">
            <figure className="ws-about-philosophy__figure ws-about-philosophy__figure--wide js-about-reveal">
              <div className="ws-about-philosophy__img-wrap image-frame">
                <img
                  src="/img/carousel-6.webp"
                  alt="Residential interior design crafted in Rajkot with warm walnut woodwork and natural daylight"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="ws-about-philosophy__caption">
                <span>Residential &amp; Commercial Interior Design</span>
                <span>Tailored spatial warmth shaped for modern living in Rajkot, Gujarat</span>
              </figcaption>
            </figure>

            <figure className="ws-about-philosophy__figure js-about-reveal">
              <div className="ws-about-philosophy__img-wrap image-frame">
                <img
                  src="/img/carousel-8.webp"
                  alt="Minimalist stone vanity and halo pendant architectural detailing by White Space"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="ws-about-philosophy__caption">
                <span>Crafted Civil &amp; Interior Detailing</span>
                <span>Honest finishes backed by precision engineering &amp; execution</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Design Meets Execution */}
      <section className="ws-about-approach" aria-labelledby="about-approach-h2">
        <div className="container">
          <div className="ws-about-approach__top js-about-reveal">
            <div className="ws-about-approach__title-col">
              <span className="eyebrow">Design &amp; Build Approach</span>
              <h2 id="about-approach-h2" className="display-lg ws-about-approach__heading">
                Integrated Planning to <em>Turnkey Completion.</em>
              </h2>
            </div>

            <div className="ws-about-approach__copy-col">
              <p>Thoughtful architecture deserves equally disciplined site delivery.</p>
              <p>
                As an experienced architecture firm in Rajkot and design and build company, White Space manages every technical and creative milestone under one accountable roof — from architectural planning &amp; design and civil construction services to custom interiors.
              </p>
              <p>
                By connecting design development directly with construction &amp; execution, our turnkey construction solutions give clients predictable timelines, transparent budgets, and effortless peace of mind.
              </p>
              <Link to="/services" className="ws-about-inline-link">
                <span>Explore Design &amp; Build Capabilities</span>
                <ArrowUpRight size={15} strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          {/* 4-Stage Process: Horizontal Timeline (Desktop) -> Vertical Timeline (Mobile) */}
          <div className="ws-about-timeline js-about-stage-group" role="list" aria-label="Four project stages">
            {APPROACH_STAGES.map((stage) => (
              <article key={stage.number} className="ws-about-stage js-about-stage-item" role="listitem">
                <div className="ws-about-stage__track" aria-hidden="true">
                  <span className="ws-about-stage__node">{stage.number}</span>
                  <span className="ws-about-stage__line" />
                </div>
                <div className="ws-about-stage__body">
                  <h3 className="ws-about-stage__title">{stage.title}</h3>
                  <p className="ws-about-stage__desc">{stage.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — What Makes Us Different */}
      <section className="ws-about-diff" aria-labelledby="about-diff-h2">
        <div className="container">
          <div className="ws-about-diff__head js-about-reveal">
            <div>
              <span className="eyebrow">The White Space Difference</span>
              <h2 id="about-diff-h2" className="display-lg ws-about-diff__heading">
                Trusted Architecture &amp; <em>Turnkey Execution in Rajkot.</em>
              </h2>
            </div>
            <Link to="/projects" className="btn-editorial">
              <span>See Built Works</span>
              <ArrowUpRight className="btn-arrow" size={16} strokeWidth={1.6} />
            </Link>
          </div>

          <div className="ws-about-diff__grid js-about-stage-group">
            {DIFFERENCE_ITEMS.map((item) => (
              <article key={item.number} className="ws-about-diff__card js-about-stage-item">
                <span className="ws-about-diff__num">{item.number}</span>
                <h3 className="ws-about-diff__title">{item.title}</h3>
                <p className="ws-about-diff__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — Closing Statement */}
      <section className="ws-about-closing" aria-labelledby="about-closing-h2">
        <div className="ws-about-closing__media" aria-hidden="true">
          <img
            src="/img/carousel-4.webp"
            alt="Luxury residential living room architecture and interior design by White Space in Rajkot"
            loading="lazy"
            decoding="async"
          />
          <div className="ws-about-closing__scrim" />
        </div>

        <div className="container ws-about-closing__inner js-about-reveal">
          <span className="eyebrow ws-about-closing__eyebrow">White Space · Rajkot, Gujarat</span>
          <h2 id="about-closing-h2" className="display-lg ws-about-closing__heading">
            Ready to Shape Your Space? <em>Build With Clarity.</em>
          </h2>
          <p className="ws-about-closing__lead">
            Connect with our interior designers in Rajkot and engineering team for cohesive architectural planning &amp; design, civil works, and turnkey construction solutions.
          </p>
          <div className="ws-about-closing__cta">
            <Link to="/contact" className="btn-editorial btn-editorial--light">
              <span>Let&apos;s Discuss Your Project</span>
              <ArrowUpRight className="btn-arrow" size={16} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 — Frequently Asked Questions */}
      <section className="ws-about-faq" aria-labelledby="about-faq-h2">
        <div className="container">
          <div className="ws-about-faq__grid">
            <div className="ws-about-faq__intro js-about-reveal">
              <span className="eyebrow">Frequently Asked Questions</span>
              <h2 id="about-faq-h2" className="display-lg ws-about-faq__heading">
                Answers Around <em>Design &amp; Execution.</em>
              </h2>
              <p className="ws-about-faq__lead">
                Common questions about our architecture &amp; interior design services, civil engineering background, and turnkey process in Rajkot, Gujarat.
              </p>
            </div>

            <div className="ws-about-faq__list js-about-reveal">
              {ABOUT_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <article
                    key={faq.question}
                    className={`ws-about-faq__item${isOpen ? ' is-open' : ''}`}
                  >
                    <h3 className="ws-about-faq__q-wrap">
                      <button
                        type="button"
                        className="ws-about-faq__trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx((prev) => (prev === idx ? null : idx))}
                      >
                        <span className="ws-about-faq__num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="ws-about-faq__q">{faq.question}</span>
                        <span className="ws-about-faq__icon" aria-hidden="true">
                          <ChevronDown size={18} strokeWidth={1.6} />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          className="ws-about-faq__panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <p className="ws-about-faq__answer">{faq.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
