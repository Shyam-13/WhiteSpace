import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { registerRepeatableReveals } from '../utils/scrollReveal';
import './Footer.css';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;
    return registerRepeatableReveals(footerRef.current, '.js-footer-reveal');
  }, []);

  return (
    <footer ref={footerRef} className="ws-footer">
      <div className="container">
        <div className="ws-footer__cta-band js-footer-reveal">
          <div>
            <span className="eyebrow">WHITE SPACE · DESIGN AND BUILD</span>
            <h2 className="display-lg ws-footer__cta-title">
              Let’s Build Something <em>Exceptional</em>
            </h2>
          </div>
          <Link to="/contact" className="btn-editorial btn-editorial--light" data-cursor="START">
            <span>Start a Conversation</span>
            <ArrowUpRight className="btn-arrow" size={16} strokeWidth={1.6} />
          </Link>
        </div>

        <div className="ws-footer__compact-row js-footer-reveal">
          <div className="ws-footer__brand-block">
            <div className="ws-footer__logo-lockup">
              <svg
                width="34"
                height="32"
                viewBox="0 0 46 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <polygon points="10,34 27,28 40,35 21,39" fill="#FFFFFF" fillOpacity="0.16" />
                <path d="M10 34V6L27 12.5V28" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="square" />
                <path d="M27 12.5V28" stroke="#A88B63" strokeWidth="1.2" />
              </svg>
              <div>
                <span className="ws-footer__brand-name">W H I T E &nbsp;S P Λ C E</span>
                <span className="ws-footer__brand-tag">{COMPANY_INFO.tagline}</span>
              </div>
            </div>

            <div className="ws-footer__socials">
              <a
                href={COMPANY_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WHITE SPACE Instagram"
                className="ws-footer__social-btn"
              >
                <Instagram size={16} strokeWidth={1.6} />
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                aria-label="Email WHITE SPACE"
                className="ws-footer__social-btn"
              >
                <Mail size={16} strokeWidth={1.6} />
              </a>
            </div>
          </div>

          <ul className="ws-footer__contact-inline">
            <li>
              <MapPin size={15} strokeWidth={1.5} className="ws-footer__icon" />
              <span>{COMPANY_INFO.shortAddress}</span>
            </li>
            <li>
              <Phone size={15} strokeWidth={1.5} className="ws-footer__icon" />
              <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phone}</a>
            </li>
            <li>
              <Mail size={15} strokeWidth={1.5} className="ws-footer__icon" />
              <a href={COMPANY_INFO.emailHref}>{COMPANY_INFO.email}</a>
            </li>
          </ul>
        </div>

        <div className="ws-footer__bottom">
          <p>© {new Date().getFullYear()} WHITE SPACE — Design and Build. All Rights Reserved.</p>
          <div className="ws-footer__bottom-right">
            <Link to="/privacy-policy" className="ws-footer__privacy-link">
              Privacy Policy
            </Link>
            <p className="ws-footer__loc">Rajkot · Gujarat · India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
