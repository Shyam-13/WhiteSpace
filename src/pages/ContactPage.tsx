import { FormEvent, useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, CheckCircle2, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { registerRepeatableReveals } from '../utils/scrollReveal';
import './ContactPage.css';

export function ContactPage() {
  useDocumentTitle(
    'Contact Studio — WHITE SPACE | Design and Build',
    'Get in touch with WHITE SPACE — Design and Build for architectural design, interior design, 3D visualization, or turnkey construction inquiries.'
  );

  const pageRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (!pageRef.current) return;
    return registerRepeatableReveals(pageRef.current, '.js-contact-reveal');
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current || status === 'sending') return;

    setStatus('sending');
    try {
      await emailjs.sendForm(
        COMPANY_INFO.emailJs.serviceId,
        COMPANY_INFO.emailJs.templateId,
        formRef.current,
        COMPANY_INFO.emailJs.publicKey
      );
      setStatus('success');
      formRef.current.reset();
    } catch (err) {
      console.error('Contact form submission failed:', err);
      setStatus('error');
    }
  };

  return (
    <div ref={pageRef} className="ws-page ws-contact-page">
      <section className="ws-page-hero">
        <div className="container">
          <span className="eyebrow">Contact Us</span>
          <h1 className="display-xl ws-page-hero__title">
            Start a <em>Conversation</em>
          </h1>
          <p className="lead-copy ws-page-hero__lead">
            Have a question or a project in mind? Share your requirements below or visit our Rajkot studio, and we will get back to you promptly.
          </p>
        </div>
      </section>

      <section className="ws-contact-main">
        <div className="container ws-contact-grid">
          <div className="ws-contact-details js-contact-reveal">
            <div className="ws-contact-block">
              <div className="ws-contact-block__icon">
                <MapPin size={18} strokeWidth={1.6} />
              </div>
              <div>
                <span className="ws-contact-block__label">Studio Address</span>
                <p className="ws-contact-block__val">{COMPANY_INFO.address}</p>
              </div>
            </div>

            <div className="ws-contact-block">
              <div className="ws-contact-block__icon">
                <Phone size={18} strokeWidth={1.6} />
              </div>
              <div>
                <span className="ws-contact-block__label">Call Us Now</span>
                <a href={COMPANY_INFO.phoneHref} className="ws-contact-block__val ws-contact-block__link">
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            <div className="ws-contact-block">
              <div className="ws-contact-block__icon">
                <Mail size={18} strokeWidth={1.6} />
              </div>
              <div>
                <span className="ws-contact-block__label">Mail Us Now</span>
                <a href={COMPANY_INFO.emailHref} className="ws-contact-block__val ws-contact-block__link">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="ws-contact-social-row">
              <a
                href={COMPANY_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial"
              >
                <Instagram size={15} />
                <span>Instagram</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="btn-editorial"
              >
                <Mail size={15} />
                <span>Email Studio</span>
              </a>
            </div>
          </div>

          <div className="ws-contact-form-wrap js-contact-reveal">
            <h2 className="display-md ws-contact-form__title">Project Inquiry</h2>
            <p className="ws-contact-form__sub">
              Tell us about your site, residential plan, interior scope, or turnkey timeline.
            </p>

            <form ref={formRef} onSubmit={handleSubmit} className="ws-contact-form">
              <div className="ws-contact-form__row">
                <label className="ws-field">
                  <span>Your Name *</span>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    placeholder="Full name"
                  />
                </label>

                <label className="ws-field">
                  <span>Your Email *</span>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    placeholder="name@example.com"
                  />
                </label>
              </div>

              <label className="ws-field">
                <span>Subject *</span>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  required
                  placeholder="Architecture / Interior Design / Turnkey Construction"
                />
              </label>

              <label className="ws-field">
                <span>Message *</span>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  required
                  placeholder="Share project location, approximate area, and goals..."
                />
              </label>

              <div className="ws-contact-form__footer">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-editorial btn-editorial--solid"
                >
                  <span>{status === 'sending' ? 'Sending Message…' : 'Send Message'}</span>
                  <ArrowUpRight className="btn-arrow" size={16} />
                </button>

                {status === 'success' && (
                  <p className="ws-form-feedback is-success" role="status">
                    <CheckCircle2 size={16} />
                    <span>Message sent successfully. Our studio will reach out shortly.</span>
                  </p>
                )}

                {status === 'error' && (
                  <p className="ws-form-feedback is-error" role="alert">
                    Unable to send automatically right now. Please call {COMPANY_INFO.phone} or email {COMPANY_INFO.email}.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="ws-contact-map" aria-label="Rajkot Office Location Map">
        <div className="container">
          <div className="ws-contact-map__frame">
            <iframe
              title="WHITE SPACE — Design and Build Studio Location"
              src={COMPANY_INFO.mapEmbedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
