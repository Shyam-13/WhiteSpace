import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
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

const APPROACH_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We begin by understanding your requirements, lifestyle, preferences, aspirations and project goals.',
  },
  {
    number: '02',
    title: 'Plan & Design',
    description:
      'We develop thoughtful design concepts and practical plans that balance creativity, functionality and the needs of your space.',
  },
  {
    number: '03',
    title: 'Build & Execute',
    description:
      'Our coordinated design and execution teams work together to bring the approved vision to life with attention to detail.',
  },
  {
    number: '04',
    title: 'Deliver',
    description:
      'We focus on the finishing details and overall experience, ensuring the completed space reflects the intent behind its design.',
  },
];

const DIFFERENCE_ITEMS: DifferenceFeature[] = [
  {
    number: '01',
    title: 'Design & Execution Together',
    description:
      'Design and execution teams collaborate under one roof to maintain consistency throughout the project.',
  },
  {
    number: '02',
    title: 'People-Centred Design',
    description:
      'Every space begins with understanding the people who will live, work and experience it.',
  },
  {
    number: '03',
    title: 'Attention to Every Detail',
    description:
      'From the initial concept to the final finishes, we value clarity, coordination and thoughtful detailing.',
  },
  {
    number: '04',
    title: 'A Seamless Journey',
    description:
      'We bring different stages of the project together to make the process simpler and more transparent for our clients.',
  },
];

export function AboutPage() {
  useDocumentTitle(
    'About White Space | Architecture & Interior Design Studio',
    'Discover White Space, established in 2018 as Aarambh Consulting Engineering. Explore our approach to architecture, interior design and integrated design and execution.',
    {
      canonicalPath: '/about',
      ogImage: '/img/properties/7/1.webp',
      ogType: 'website',
    }
  );

  const pageRef = useRef<HTMLDivElement>(null);

  // LocalBusiness JSON-LD structured data strictly from verified studio details
  useEffect(() => {
    const origin = window.location.origin;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ArchitecturalFirm',
      name: 'WHITE SPACE — Design and Build',
      alternateName: 'Aarambh Consulting Engineering',
      foundingDate: '2018',
      description:
        'Architecture and interior design studio integrating spatial planning, residential and commercial interior design, construction and execution under one roof in Rajkot, Gujarat.',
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
            alt="Open-plan architectural living and dining room designed by White Space in Rajkot"
            className="ws-about-hero__img"
            decoding="async"
          />
          <div className="ws-about-hero__scrim" />
        </div>

        <div className="container ws-about-hero__inner">
          <h1 id="about-page-h1" className="ws-about-hero__label js-about-hero-in">
            About White Space
          </h1>
          <h2 className="display-xl ws-about-hero__title js-about-hero-in">
            From a Vision to a Space <em>You Call Your Own.</em>
          </h2>
          <p className="ws-about-hero__lead js-about-hero-in">
            We bring design, planning and execution together to create thoughtful spaces that reflect the people who live and work in them.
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
                A Journey Built Around <em>One Vision.</em>
              </h2>

              <div className="ws-about-story__prose">
                <p>
                  White Space began its journey in 2018 as Aarambh Consulting Engineering, founded on a simple belief: designing a space and bringing it to life should be a seamless experience.
                </p>
                <p>
                  With a foundation in civil construction, we understood the challenges that often exist between architectural design and on-site execution. Clients frequently had to coordinate with separate designers, contractors and execution teams, making it difficult to maintain a consistent vision throughout the process.
                </p>
                <p>We saw an opportunity to make things different.</p>
                <p>
                  By bringing design and execution together under one roof, we created a collaborative approach where every stage of a project works towards the same vision — from the first concept to the final detail.
                </p>
                <p>
                  After successfully completing 50+ projects, we evolved into White Space — a new identity that reflects our ambition to grow, explore new possibilities and create meaningful spaces around the people who experience them.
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
                  alt="Residential interior staircase, brass mirror feature wall and dining design built by White Space"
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
                  <span className="ws-about-milestone__label">Projects Completed</span>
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
                Every Space Has a Story. <em>Every Story Is Different.</em>
              </h2>
            </div>

            <div className="ws-about-philosophy__prose">
              <p>
                We believe a well-designed space should reflect the people who call it their own.
              </p>
              <p>
                A home is more than walls and furniture. It represents a person&apos;s lifestyle, culture, preferences and aspirations. The same philosophy applies to every workplace and commercial environment.
              </p>
              <p>
                Whether it is the warmth of a traditional Gujarati home or the distinctive character of a Kerala-inspired space, we believe design should adapt to the people — never the other way around.
              </p>
              <p>
                Our approach begins with understanding how you live, work and experience a space. We then translate those insights into thoughtful designs that balance aesthetics, functionality and individuality.
              </p>
            </div>
          </header>

          <div className="ws-about-philosophy__gallery">
            <figure className="ws-about-philosophy__figure ws-about-philosophy__figure--wide js-about-reveal">
              <div className="ws-about-philosophy__img-wrap image-frame">
                <img
                  src="/img/carousel-6.webp"
                  alt="Residential interior design crafted with warm walnut woodwork and soft natural daylight"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="ws-about-philosophy__caption">
                <span>Residential Interior Design</span>
                <span>Personal warmth shaped through natural light &amp; timber detailing</span>
              </figcaption>
            </figure>

            <figure className="ws-about-philosophy__figure js-about-reveal">
              <div className="ws-about-philosophy__img-wrap image-frame">
                <img
                  src="/img/carousel-8.webp"
                  alt="Minimalist stone cladding, custom vanity and illuminated mirror interior crafted by White Space"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="ws-about-philosophy__caption">
                <span>Crafted Materiality</span>
                <span>Honest finishes tailored for comfort &amp; longevity</span>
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
              <span className="eyebrow">Our Approach</span>
              <h2 id="about-approach-h2" className="display-lg ws-about-approach__heading">
                One Vision. <em>From Concept to Completion.</em>
              </h2>
            </div>

            <div className="ws-about-approach__copy-col">
              <p>A great design deserves an equally thoughtful execution.</p>
              <p>
                At White Space, our designers and execution teams work together throughout the project journey. This collaboration helps ensure that every idea is understood, every detail is considered and the original vision is carried through to the final outcome.
              </p>
              <p>
                From initial planning and design development to construction and execution, we bring the entire process together under one coordinated approach.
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
                Thoughtfully Designed. <em>Carefully Executed.</em>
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
            alt="Luxury residential living room architecture and interior design by White Space"
            loading="lazy"
            decoding="async"
          />
          <div className="ws-about-closing__scrim" />
        </div>

        <div className="container ws-about-closing__inner js-about-reveal">
          <span className="eyebrow ws-about-closing__eyebrow">Architecture &amp; Interior Design Studio</span>
          <h2 id="about-closing-h2" className="display-lg ws-about-closing__heading">
            We Don&apos;t Just Design Spaces. <em>We Bring Your Vision to Life.</em>
          </h2>
          <p className="ws-about-closing__lead">
            Every project begins with an idea. We bring the people, planning and execution together to turn that idea into a space that feels truly yours.
          </p>
          <div className="ws-about-closing__cta">
            <Link to="/contact" className="btn-editorial btn-editorial--light">
              <span>Let&apos;s Discuss Your Project</span>
              <ArrowUpRight className="btn-arrow" size={16} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
