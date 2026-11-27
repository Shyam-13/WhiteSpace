import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, ChevronDown, Menu, X } from 'lucide-react';
import { CategoryRecord, loadPortfolioData } from '../data/portfolio';
import { COMPANY_INFO } from '../data/siteData';
import './Navbar.css';

interface NavbarProps {
  brochureOpen?: boolean;
  onOpenBrochure?: () => void;
}

export function Navbar({ brochureOpen = false, onOpenBrochure }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const location = useLocation();

  useEffect(() => {
    loadPortfolioData()
      .then((d) => setCategories(d.categories))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || brochureOpen ? 'hidden' : '';
    return () => {
      if (!brochureOpen) {
        document.body.style.overflow = '';
      }
    };
  }, [mobileOpen, brochureOpen]);

  const handleBrochureClick = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
    onOpenBrochure?.();
  };

  return (
    <>
      <header className={`ws-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container ws-nav__inner">
          <Link to="/" className="ws-nav__brand" aria-label="WHITE SPACE Design and Build Home">
            <svg
              className="ws-nav__logo-mark"
              viewBox="0 0 46 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <polygon points="10,34 27,28 40,35 21,39" fill="#20211F" fillOpacity="0.16" />
              <path d="M10 34V6L27 12.5V28" stroke="#20211F" strokeWidth="2.1" strokeLinecap="square" />
              <path d="M27 12.5V28" stroke="#20211F" strokeWidth="1" strokeOpacity="0.65" />
            </svg>
            <div className="ws-nav__brand-text">
              <span className="ws-nav__brand-name">W H I T E &nbsp;S P Λ C E</span>
              <span className="ws-nav__brand-sub">{COMPANY_INFO.tagline}</span>
            </div>
          </Link>

          <nav className="ws-nav__links" aria-label="Primary Navigation">
            <NavLink to="/" end className="ws-nav__link">
              Home
            </NavLink>
            <NavLink to="/about" className="ws-nav__link">
              About
            </NavLink>
            <NavLink to="/services" className="ws-nav__link">
              Services
            </NavLink>

            <div
              className="ws-nav__dropdown"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <NavLink
                to="/projects"
                className="ws-nav__link ws-nav__link--trigger"
                aria-expanded={dropdownOpen}
              >
                <span>Projects</span>
                <ChevronDown size={14} strokeWidth={1.6} />
              </NavLink>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    className="ws-nav__dropdown-menu"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link to="/projects" className="ws-nav__dropdown-item ws-nav__dropdown-item--all">
                      All Portfolio Works
                    </Link>
                    <div className="ws-nav__dropdown-divider" />
                    {categories.map((cat) => (
                      <Link
                        key={cat.categoryID}
                        to={`/project/${cat.categoryID}`}
                        className="ws-nav__dropdown-item"
                      >
                        <span>{cat.name}</span>
                        <ArrowUpRight size={13} strokeWidth={1.5} />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/gallery" className="ws-nav__link">
              Gallery
            </NavLink>
            <NavLink to="/contact" className="ws-nav__link">
              Contact
            </NavLink>
          </nav>

          <div className="ws-nav__actions">
            <button
              type="button"
              onClick={handleBrochureClick}
              className="ws-nav__brochure-btn"
              aria-haspopup="dialog"
              aria-expanded={brochureOpen}
            >
              <BookOpen size={14} strokeWidth={1.6} />
              <span>Virtual Brochure</span>
            </button>

            <Link to="/contact" className="ws-nav__cta">
              <span>Start a Project</span>
              <ArrowUpRight size={14} strokeWidth={1.6} />
            </Link>

            <button
              type="button"
              className="ws-nav__burger"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="ws-mobile-drawer"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ws-mobile-drawer__inner container">
              <div className="ws-mobile-drawer__list">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04, duration: 0.35 }}
                >
                  <button
                    type="button"
                    onClick={handleBrochureClick}
                    className="ws-mobile-drawer__brochure-btn"
                  >
                    <span className="ws-mobile-drawer__brochure-left">
                      <BookOpen size={18} strokeWidth={1.6} />
                      <span>
                        <strong>Virtual Brochure</strong>
                        <small>Interactive Studio Flipbook</small>
                      </span>
                    </span>
                    <ArrowUpRight size={17} strokeWidth={1.6} />
                  </button>
                </motion.div>

                {[
                  { to: '/', label: 'Home', num: '01' },
                  { to: '/about', label: 'About Studio', num: '02' },
                  { to: '/services', label: 'Services', num: '03' },
                  { to: '/projects', label: 'Projects', num: '04' },
                  { to: '/gallery', label: 'Visual Gallery', num: '05' },
                  { to: '/contact', label: 'Contact', num: '06' },
                ].map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.4 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className="ws-mobile-drawer__link"
                    >
                      <span className="ws-mobile-drawer__num">{item.num}</span>
                      <span className="ws-mobile-drawer__title font-display">{item.label}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              {categories.length > 0 && (
                <div className="ws-mobile-drawer__cats">
                  <span className="ws-mobile-drawer__cats-label">Typologies</span>
                  <div className="ws-mobile-drawer__cats-row">
                    {categories.map((cat) => (
                      <Link
                        key={cat.categoryID}
                        to={`/project/${cat.categoryID}`}
                        className="ws-mobile-drawer__cat-chip"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="ws-mobile-drawer__footer">
                <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phone}</a>
                <a href={COMPANY_INFO.emailHref}>{COMPANY_INFO.email}</a>
                <p>{COMPANY_INFO.shortAddress}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
