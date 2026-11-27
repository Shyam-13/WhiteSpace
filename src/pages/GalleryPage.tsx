import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { CategoryRecord, ProjectRecord, loadPortfolioData } from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './GalleryPage.css';

interface FlatGalleryFrame {
  imagePath: string;
  project: ProjectRecord;
}

export function GalleryPage() {
  useDocumentTitle(
    'Visual Gallery — WHITE SPACE | Design and Build',
    'Curated photographic archive of residential architecture, bespoke interiors, and office spaces designed and built by WHITE SPACE.'
  );

  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [selectedCat, setSelectedCat] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(24);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    loadPortfolioData()
      .then((d) => {
        setCategories(d.categories);
        setProjects(d.projects);
      })
      .catch(() => {
        setCategories([]);
        setProjects([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const frames: FlatGalleryFrame[] = useMemo(() => {
    const out: FlatGalleryFrame[] = [];
    for (const proj of projects) {
      if (selectedCat !== null && proj.categoryID !== selectedCat) continue;
      for (const img of proj.gallery) {
        out.push({ imagePath: img.imagePath, project: proj });
      }
    }
    return out;
  }, [projects, selectedCat]);

  const visibleFrames = frames.slice(0, visibleCount);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % visibleFrames.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + visibleFrames.length) % visibleFrames.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visibleFrames.length]);

  return (
    <div className="ws-page ws-gallery-page">
      <section className="ws-page-hero">
        <div className="container">
          <span className="eyebrow">Visual Archive</span>
          <h1 className="display-xl ws-page-hero__title">
            Architectural &amp; Interior <em>Plates</em>
          </h1>
          <p className="lead-copy ws-page-hero__lead">
            Explore {frames.length} photographed interior compositions, elevation details, and completed spatial studies.
          </p>

          <div className="ws-filter-bar">
            <button
              type="button"
              onClick={() => {
                setSelectedCat(null);
                setVisibleCount(24);
              }}
              className={`ws-filter-pill ${selectedCat === null ? 'is-active' : ''}`}
            >
              All Frames
            </button>
            {categories
              .filter((c) => projects.some((p) => p.categoryID === c.categoryID))
              .map((cat) => (
                <button
                  key={cat.categoryID}
                  type="button"
                  onClick={() => {
                    setSelectedCat(cat.categoryID);
                    setVisibleCount(24);
                  }}
                  className={`ws-filter-pill ${selectedCat === cat.categoryID ? 'is-active' : ''}`}
                >
                  {cat.name}
                </button>
              ))}
          </div>
        </div>
      </section>

      <section className="ws-gallery-grid-wrap">
        <div className="container">
          {loading ? (
            <div className="ws-gallery-grid">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="ws-gallery-skeleton" />
              ))}
            </div>
          ) : (
            <>
              <div className="ws-gallery-grid">
                {visibleFrames.map((frame, idx) => (
                  <button
                    key={`${frame.imagePath}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="ws-gallery-tile image-frame"
                    data-cursor="ZOOM"
                    aria-label={`${frame.project.displayTitle} frame ${idx + 1}`}
                  >
                    <img
                      src={frame.imagePath}
                      alt={`${frame.project.displayTitle} interior view`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="ws-gallery-tile__caption">
                      <span>{frame.project.displayTitle}</span>
                      <span>{frame.project.categoryName}</span>
                    </div>
                  </button>
                ))}
              </div>

              {visibleCount < frames.length && (
                <div className="ws-gallery-more">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 24)}
                    className="btn-editorial"
                  >
                    <span>Load More Photographs ({frames.length - visibleCount} remaining)</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {lightboxIdx !== null && visibleFrames[lightboxIdx] && (
        <div
          className="ws-lightbox"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="ws-lightbox__close"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close"
          >
            <X size={22} />
          </button>
          <button
            type="button"
            className="ws-lightbox__nav ws-lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + visibleFrames.length) % visibleFrames.length);
            }}
            aria-label="Previous"
          >
            <ArrowLeft size={22} />
          </button>

          <div className="ws-lightbox__stage" onClick={(e) => e.stopPropagation()}>
            <img
              src={visibleFrames[lightboxIdx].imagePath}
              alt={visibleFrames[lightboxIdx].project.displayTitle}
            />
            <div className="ws-lightbox__caption">
              <Link
                to={`/projects/${visibleFrames[lightboxIdx].project.slug}`}
                className="ws-gallery-lb-link"
              >
                <span>{visibleFrames[lightboxIdx].project.displayTitle}</span>
                <ArrowUpRight size={14} />
              </Link>
              <span>
                {lightboxIdx + 1} / {visibleFrames.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="ws-lightbox__nav ws-lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % visibleFrames.length);
            }}
            aria-label="Next"
          >
            <ArrowRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
