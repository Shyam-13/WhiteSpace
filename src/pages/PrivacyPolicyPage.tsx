import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './PrivacyPolicyPage.css';

export function PrivacyPolicyPage() {
  useDocumentTitle(
    'Privacy Policy — WHITE SPACE | Design and Build',
    'Learn how WHITE SPACE — Design and Build handles inquiry details shared through our contact form and Studio Guide chatbot.'
  );

  return (
    <div className="ws-page ws-privacy-page">
      <section className="ws-page-hero">
        <div className="container">
          <Link to="/" className="ws-privacy-back">
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </Link>
          <span className="eyebrow">Privacy &amp; Data Practices</span>
          <h1 className="display-xl ws-page-hero__title">
            Privacy <em>Policy</em>
          </h1>
          <p className="lead-copy ws-page-hero__lead">
            WHITE SPACE — Design and Build respects your privacy and explains transparently how contact information shared through our website is used.
          </p>
        </div>
      </section>

      <section className="ws-privacy-body">
        <div className="container ws-privacy-grid">
          <article className="ws-privacy-section">
            <span className="ws-privacy-num">01</span>
            <div>
              <h2 className="display-md">Information We Request</h2>
              <p>
                When you use the Studio Guide chatbot registration form or the Contact page inquiry form, we ask only for basic communication details required to understand your request and follow up with you: your full name, mobile number with country code, email address, and project enquiry message. We do not ask for or store financial, government ID, or sensitive personal data.
              </p>
            </div>
          </article>

          <article className="ws-privacy-section">
            <span className="ws-privacy-num">02</span>
            <div>
              <h2 className="display-md">Why We Collect These Details</h2>
              <p>
                Your contact information is collected solely to personalize your studio assistance session, answer questions about WHITE SPACE’s architectural and interior services, and pre-fill an inquiry if you choose to contact our team directly on WhatsApp or via email.
              </p>
            </div>
          </article>

          <article className="ws-privacy-section">
            <span className="ws-privacy-num">03</span>
            <div>
              <h2 className="display-md">Consent &amp; Local Browser Storage</h2>
              <p>
                Details entered into the Studio Guide chatbot are recorded only after you review this notice and check the required consent box. Active session data and chat history are kept locally in your current browser (`sessionStorage` / `localStorage`) so you do not have to re-enter your details while browsing during the same session. Local browser storage does not transmit data to any external AI model or unauthorized third party.
              </p>
            </div>
          </article>

          <article className="ws-privacy-section">
            <span className="ws-privacy-num">04</span>
            <div>
              <h2 className="display-md">Direct WhatsApp &amp; Contact Inquiries</h2>
              <p>
                Choosing <strong>Chat on WhatsApp</strong> opens WhatsApp directly (`wa.me`) with a pre-filled message containing the name, mobile number, email, and question you provided, only when you explicitly click the WhatsApp button. Submitting the separate <Link to="/contact" className="ws-privacy-inline-link">Contact Page form</Link> delivers your message to our studio via EmailJS.
              </p>
            </div>
          </article>

          <article className="ws-privacy-section">
            <span className="ws-privacy-num">05</span>
            <div>
              <h2 className="display-md">Studio Contact for Privacy Questions</h2>
              <p>
                If you have any questions about information shared with WHITE SPACE — Design and Build, please reach out directly:
              </p>
              <div className="ws-privacy-contact-card">
                <div>
                  <MapPin size={16} />
                  <span>{COMPANY_INFO.address}</span>
                </div>
                <div>
                  <Phone size={16} />
                  <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phone}</a>
                </div>
                <div>
                  <Mail size={16} />
                  <a href={COMPANY_INFO.emailHref}>{COMPANY_INFO.email}</a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
