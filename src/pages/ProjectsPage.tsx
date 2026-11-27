import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CategoryRecord, ProjectRecord, loadPortfolioData } from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './ProjectsPage.css';

export function ProjectsPage() {
  const { categoryID } = useParams<{ categoryID?: string }>();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const activeCategoryId = categoryID ? Number(categoryID) : null;

  useEffect(() => {
    loadPortfolioData()
      .then((data) => {
        setCategories(data.categories);
        setProjects(data.projects);
      })
      .catch(() => {
        setCategories([]);
        setProjects([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const activeCategoryName = useMemo(() => {
    if (!activeCategoryId) return 'All Works';
    return categories.find((c) => c.categoryID === activeCategoryId)?.name || 'Projects';
  }, [activeCategoryId, categories]);

  useDocumentTitle(
    `${activeCategoryName} — Portfolio | WHITE SPACE`,
    'Explore residential, tenament, and office interior case studies designed and built by WHITE SPACE.'
  );

  const filteredProjects = useMemo(() => {
    if (!activeCategoryId) return projects;
    return projects.filter((p) => p.categoryID === activeCategoryId);
  }, [activeCategoryId, projects]);

  const countsByCat = useMemo(() => {
    const map = new Map<number, number>();
    for (const p of projects) {
      map.set(p.categoryID, (map.get(p.categoryID) || 0) + 1);
    }
    return map;
  }, [projects]);

  return (
    <div className="ws-page ws-projects-page">
      <section className="ws-page-hero">
        <div className="container">
          <span className="eyebrow">Portfolio Archive</span>
          <h1 className="display-xl ws-page-hero__title">
            Find &amp; Explore Spaces <em>Built to Last</em>
          </h1>
          <p className="lead-copy ws-page-hero__lead">
            Residential tenaments, multi-storey flats, and bespoke workspace interiors crafted across Rajkot.
          </p>

          <div className="ws-filter-bar" role="tablist" aria-label="Filter projects by category">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategoryId === null}
              onClick={() => navigate('/projects')}
              className={`ws-filter-pill ${activeCategoryId === null ? 'is-active' : ''}`}
            >
              <span>All Works</span>
              <span className="ws-filter-pill__count">{projects.length}</span>
            </button>

            {categories.map((cat) => {
              const active = activeCategoryId === cat.categoryID;
              const count = countsByCat.get(cat.categoryID) || 0;
              return (
                <button
                  key={cat.categoryID}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => navigate(`/project/${cat.categoryID}`)}
                  className={`ws-filter-pill ${active ? 'is-active' : ''}`}
                >
                  <span>{cat.name}</span>
                  <span className="ws-filter-pill__count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ws-portfolio-section">
        <div className="container">
          {loading ? (
            <div className="ws-portfolio-skeleton">
              {[0, 1, 2, 3].map((n) => (
                <div key={n} className="ws-skeleton-card" />
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="ws-empty-state">
              <span className="eyebrow">{activeCategoryName}</span>
              <h2 className="display-md">Commercial Portfolio Archive Updating</h2>
              <p className="lead-copy">
                We undertake commercial architecture, showrooms, and office turnkeys tailored to business needs.
                Reach out to view recent off-site commercial drawings and executed work in Rajkot.
              </p>
              <div className="ws-empty-state__actions">
                <Link to="/contact" className="btn-editorial btn-editorial--solid">
                  <span>Request Commercial Portfolio</span>
                  <ArrowUpRight className="btn-arrow" size={16} />
                </Link>
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className="btn-editorial"
                >
                  <span>View All Published Projects</span>
                </button>
              </div>
            </div>
          ) : (
            <motion.div layout className="ws-editorial-portfolio">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => {
                  const isWide = idx % 3 === 0;
                  return (
                    <motion.article
                      key={project.propertyID}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className={`ws-case-tile ${isWide ? 'ws-case-tile--wide' : ''}`}
                    >
                      <Link
                        to={`/projects/${project.slug}`}
                        className="ws-case-tile__link"
                        data-cursor="CASE STUDY"
                      >
                        <div className="ws-case-tile__media image-frame">
                          <img
                            src={project.mainImagePath}
                            alt={project.displayTitle}
                            loading={idx < 2 ? 'eager' : 'lazy'}
                            decoding="async"
                          />
                          <div className="ws-case-tile__overlay">
                            <span>View Case Study</span>
                            <ArrowUpRight size={16} />
                          </div>
                        </div>

                        <div className="ws-case-tile__info">
                          <div className="ws-case-tile__top">
                            <span className="ws-case-tile__cat">{project.categoryName}</span>
                            <span className="ws-case-tile__frames">
                              {project.gallery.length} Photographs
                            </span>
                          </div>
                          <h2 className="ws-case-tile__title font-display">{project.displayTitle}</h2>
                          <p className="ws-case-tile__desc">
                            {project.propertyType} — {project.description}
                          </p>
                        </div>
                      </Link>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
