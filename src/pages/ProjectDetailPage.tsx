import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { ProjectRecord, loadPortfolioData } from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { registerRepeatableReveals } from '../utils/scrollReveal';
import './ProjectDetailPage.css';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pageRef = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    loadPortfolioData()
      .then((data) => setProjects(data.projects))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (loading || !pageRef.current) return;
    return registerRepeatableReveals(pageRef.current, '.js-detail-reveal');
  }, [loading, slug]);

  const currentIdx = useMemo(() => {
    if (!slug) return -1;
    return projects.findIndex(
      (p) => p.slug === slug || String(p.propertyID) === slug
    );
  }, [projects, slug]);

  const project = currentIdx >= 0 ? projects[currentIdx] : null;
  const prevProject =
    projects.length > 1 && currentIdx >= 0
      ? projects[(currentIdx - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    projects.length > 1 && currentIdx >= 0
      ? projects[(currentIdx + 1) % projects.length]
      : null;

  const relatedProjects = useMemo(() => {
    if (!project) return [];
    const sameCategory = projects.filter(
      (p) => p.propertyID !== project.propertyID && p.categoryID === project.categoryID
    );
    const others = projects.filter(
      (p) => p.propertyID !== project.propertyID && p.categoryID !== project.categoryID
    );
    return [...sameCategory, ...others].slice(0, 2);
  }, [project, projects]);

  useDocumentTitle(
    project
      ? `${project.displayTitle} — WHITE SPACE | Design and Build`
      : 'Project Case Study — WHITE SPACE',
    project ? `${project.propertyType} — ${project.description}` : undefined
  );

  useEffect(() => {
    if (lightboxIdx === null || !project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % project.gallery.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, project]);

  if (loading) {
    return (
      <div className="ws-page ws-detail-loading container">
        <p>Loading architectural case study…</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="ws-page container ws-detail-missing">
        <span className="eyebrow">Portfolio</span>
        <h1 className="display-lg">Project Case Study Not Found</h1>
        <Link to="/projects" className="btn-editorial">
          <ArrowLeft size={16} />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    );
  }

  const gallery = project.gallery;

  return (
    <div ref={pageRef} className="ws-page ws-detail-page">
      {/* Header & Breadcrumb */}
      <section className="ws-detail-head">
        <div className="container">
          <div className="ws-detail-head__nav">
            <Link to="/projects" className="ws-detail-back">
              <ArrowLeft size={15} />
              <span>All Projects</span>
            </Link>
            <Link to={`/project/${project.categoryID}`} className="ws-detail-cat-link">
              {project.categoryName}
            </Link>
          </div>

          <h1 className="display-xl ws-detail-head__title">{project.displayTitle}</h1>

          <div className="ws-detail-specs">
            <div className="ws-detail-spec">
              <span className="ws-detail-spec__label">Typology</span>
              <span className="ws-detail-spec__val">{project.categoryName}</span>
            </div>
            <div className="ws-detail-spec">
              <span className="ws-detail-spec__label">Configuration</span>
              <span className="ws-detail-spec__val">{project.propertyType}</span>
            </div>
            <div className="ws-detail-spec">
              <span className="ws-detail-spec__label">Overview</span>
              <span className="ws-detail-spec__val">{project.description}</span>
            </div>
            <div className="ws-detail-spec">
              <span className="ws-detail-spec__label">Visual Documentation</span>
              <span className="ws-detail-spec__val">{gallery.length} Interior &amp; Architectural Views</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Full-Width Architectural Image */}
      <section className="ws-detail-hero">
        <div className="container">
          <button
            type="button"
            className="ws-detail-hero__frame image-frame"
            onClick={() => setLightboxIdx(0)}
            data-cursor="ZOOM"
            aria-label="Inspect main project image full screen"
          >
            <img src={project.mainImagePath} alt={project.displayTitle} />
            <span className="ws-zoom-badge">
              <Maximize2 size={14} /> Full View
            </span>
          </button>
        </div>
      </section>

      {/* Editorial Visual Sequence */}
      <section className="ws-detail-gallery">
        <div className="container">
          <div className="ws-detail-gallery__intro">
            <span className="eyebrow">Spatial Walkthrough</span>
            <h2 className="display-md">Project Photography &amp; Interior Views</h2>
          </div>

          <div className="ws-detail-gallery__grid">
            {gallery.map((item, idx) => {
              const isFeature = idx % 5 === 0;
              return (
                <button
                  key={`${item.imagePath}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`ws-detail-shot image-frame js-detail-reveal ${isFeature ? 'ws-detail-shot--full' : ''}`}
                  data-cursor="INSPECT"
                  aria-label={`View photograph ${idx + 1} of ${project.displayTitle}`}
                >
                  <img
                    src={item.imagePath}
                    alt={`${project.displayTitle} — View ${idx + 1}`}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className="ws-detail-shot__index">
                    {String(idx + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="ws-detail-related">
          <div className="container">
            <div className="ws-section-head">
              <div>
                <span className="eyebrow">Continue Exploring</span>
                <h2 className="display-md ws-section-title">Related Architectural Works</h2>
              </div>
              <Link to="/contact" className="btn-editorial btn-editorial--solid">
                <span>Discuss a Similar Project</span>
                <ArrowUpRight className="btn-arrow" size={16} />
              </Link>
            </div>

            <div className="ws-detail-related__grid">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.propertyID}
                  to={`/projects/${rel.slug}`}
                  className="ws-case-tile__link"
                  data-cursor="VIEW"
                >
                  <div className="ws-case-tile__media image-frame">
                    <img src={rel.mainImagePath} alt={rel.displayTitle} loading="lazy" />
                  </div>
                  <div className="ws-case-tile__info">
                    <div className="ws-case-tile__top">
                      <span className="ws-case-tile__cat">{rel.categoryName}</span>
                      <span className="ws-case-tile__frames">{rel.gallery.length} Frames</span>
                    </div>
                    <h3 className="ws-case-tile__title font-display">{rel.displayTitle}</h3>
                    <p className="ws-case-tile__desc">{rel.propertyType}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Previous / Next Navigation */}
      {(prevProject || nextProject) && (
        <section className="ws-detail-pager">
          <div className="container ws-detail-pager__grid">
            {prevProject ? (
              <Link to={`/projects/${prevProject.slug}`} className="ws-pager-link">
                <span className="ws-pager-link__dir">
                  <ArrowLeft size={14} /> Previous Project
                </span>
                <span className="ws-pager-link__title font-display">{prevProject.displayTitle}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link to={`/projects/${nextProject.slug}`} className="ws-pager-link ws-pager-link--next">
                <span className="ws-pager-link__dir">
                  Next Project <ArrowRight size={14} />
                </span>
                <span className="ws-pager-link__title font-display">{nextProject.displayTitle}</span>
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            className="ws-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Project photograph viewer"
          >
            <button
              type="button"
              className="ws-lightbox__close"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
            >
              <X size={22} />
            </button>

            <button
              type="button"
              className="ws-lightbox__nav ws-lightbox__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + gallery.length) % gallery.length);
              }}
              aria-label="Previous photograph"
            >
              <ArrowLeft size={22} />
            </button>

            <div className="ws-lightbox__stage" onClick={(e) => e.stopPropagation()}>
              <img
                src={gallery[lightboxIdx].imagePath}
                alt={`${project.displayTitle} view ${lightboxIdx + 1}`}
              />
              <div className="ws-lightbox__caption">
                <span>{project.displayTitle}</span>
                <span>
                  {lightboxIdx + 1} / {gallery.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="ws-lightbox__nav ws-lightbox__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % gallery.length);
              }}
              aria-label="Next photograph"
            >
              <ArrowRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
