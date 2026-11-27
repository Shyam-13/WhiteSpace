import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Lock,
  MessageCircle,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { COUNTRY_CODE_OPTIONS } from '../config/chatbotConfig';
import {
  ChatbotActionLink,
  getChatbotMetadata,
  resolveChatbotAnswer,
} from '../utils/chatbotEngine';
import {
  ChatLeadMessage,
  LeadValidationResult,
  StudioLeadRecord,
  buildWhatsAppEnquiryUrl,
  createLeadId,
  loadActiveSessionLead,
  saveActiveSessionLead,
  validateLeadRegistration,
} from '../utils/leadStorage';
import './StudioChatbot.css';

interface ChatUiMessage extends ChatLeadMessage {
  actions?: ChatbotActionLink[];
  showWhatsAppCta?: boolean;
  enquiryForWhatsApp?: string;
}

function formatTime(date: Date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function buildPersonalizedWelcome(firstName: string): ChatUiMessage {
  return {
    id: `welcome-${Date.now()}`,
    sender: 'assistant',
    text: `Hello ${firstName}! Welcome to WHITE SPACE — Design and Build.\n\nI can answer questions about our architecture, interior design, 3D animation, house planning, renovation, turnkey construction, selected Rajkot projects, or contact details.`,
    timestamp: formatTime(),
    category: 'Personalized Guide',
  };
}

export function StudioChatbot() {
  const metadata = useMemo(() => getChatbotMetadata(), []);
  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  // Persist registered session lead so visitor details are not requested again during active session
  const [activeLead, setActiveLead] = useState<StudioLeadRecord | null>(() =>
    typeof window !== 'undefined' ? loadActiveSessionLead() : null
  );

  const [open, setOpen] = useState(false);

  // Registration form fields & validation state
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState<string>(COUNTRY_CODE_OPTIONS[0].code);
  const [mobileDigits, setMobileDigits] = useState('');
  const [email, setEmail] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [formErrors, setFormErrors] = useState<LeadValidationResult['errors']>({});

  // Chat state
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatUiMessage[]>(() => {
    const saved = typeof window !== 'undefined' ? loadActiveSessionLead() : null;
    if (saved) {
      return saved.messages.length > 0
        ? saved.messages
        : [buildPersonalizedWelcome(saved.firstName)];
    }
    return [];
  });
  const [suggestions, setSuggestions] = useState<string[]>(() => metadata.suggestedQuestions);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<number | null>(null);

  const clearPendingTimer = () => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearPendingTimer();
  }, []);

  // Scroll message list into view smoothly inside the widget only
  useEffect(() => {
    if (!open || !activeLead) return;
    scrollEndRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [open, activeLead, messages, isTyping, prefersReducedMotion]);

  // Accessible focus management & Escape handling
  useEffect(() => {
    if (!open) return;

    const focusTimer = window.setTimeout(() => {
      if (activeLead) {
        chatInputRef.current?.focus();
      } else {
        nameInputRef.current?.focus();
      }
    }, 120);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.querySelector('.ws-brochure-overlay')) return;
        setOpen(false);
        window.setTimeout(() => launcherRef.current?.focus(), 40);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, activeLead]);

  const handleRegistrationSubmit = (e: FormEvent) => {
    e.preventDefault();

    const validation = validateLeadRegistration({
      fullName,
      countryCode,
      mobileNumber: mobileDigits,
      email,
      consentAccepted,
    });

    if (!validation.valid || !validation.normalized) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    const nowIso = new Date().toISOString();
    const initialMsg = buildPersonalizedWelcome(validation.normalized.firstName);

    const newLead: StudioLeadRecord = {
      leadId: createLeadId(),
      fullName: validation.normalized.fullName,
      firstName: validation.normalized.firstName,
      mobileNumber: validation.normalized.mobileNumber,
      email: validation.normalized.email,
      consentAccepted: true,
      consentTimestamp: nowIso,
      registeredAt: nowIso,
      messages: [
        {
          id: initialMsg.id,
          sender: initialMsg.sender,
          text: initialMsg.text,
          timestamp: initialMsg.timestamp,
          category: initialMsg.category,
        },
      ],
      visitorEnquiries: [],
      latestEnquiry: '',
      source: 'website-chatbot',
    };

    saveActiveSessionLead(newLead);
    setActiveLead(newLead);
    setMessages([initialMsg]);
    setSuggestions(metadata.suggestedQuestions);
  };

  const persistMessagesToLead = useCallback(
    (nextMessages: ChatUiMessage[], newEnquiry?: string) => {
      if (!activeLead) return;
      const sanitizedMessages: ChatLeadMessage[] = nextMessages.map((m) => ({
        id: m.id,
        sender: m.sender,
        text: m.text,
        timestamp: m.timestamp,
        category: m.category,
      }));
      const updatedEnquiries = newEnquiry
        ? [...activeLead.visitorEnquiries, newEnquiry]
        : activeLead.visitorEnquiries;

      const updatedLead: StudioLeadRecord = {
        ...activeLead,
        messages: sanitizedMessages,
        visitorEnquiries: updatedEnquiries,
        latestEnquiry: newEnquiry || activeLead.latestEnquiry,
      };
      setActiveLead(updatedLead);
      saveActiveSessionLead(updatedLead);
    },
    [activeLead]
  );

  const sendQuestion = useCallback(
    (rawText: string) => {
      if (!activeLead || isTyping) return;
      const trimmed = rawText.trim();
      if (!trimmed) return;

      const userMsg: ChatUiMessage = {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: trimmed,
        timestamp: formatTime(),
      };

      const withUser = [...messages, userMsg];
      setMessages(withUser);
      setInput('');

      const delay = prefersReducedMotion ? 0 : 420;
      if (delay > 0) setIsTyping(true);

      clearPendingTimer();
      replyTimerRef.current = window.setTimeout(() => {
        const result = resolveChatbotAnswer(trimmed);
        const assistantMsg: ChatUiMessage = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          text: result.answer,
          timestamp: formatTime(),
          category: result.category,
          actions: result.actions,
          showWhatsAppCta: !result.matched,
          enquiryForWhatsApp: !result.matched ? trimmed : undefined,
        };

        const withBot = [...withUser, assistantMsg];
        setMessages(withBot);
        persistMessagesToLead(withBot, trimmed);
        if (result.followUps.length > 0) {
          setSuggestions(result.followUps);
        }
        setIsTyping(false);
        replyTimerRef.current = null;
      }, delay);
    },
    [activeLead, isTyping, messages, persistMessagesToLead, prefersReducedMotion]
  );

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  // Restart conversation cleanly without forcing the same session visitor to re-register
  const handleRestartConversation = () => {
    if (!activeLead) return;
    clearPendingTimer();
    setIsTyping(false);
    setInput('');
    const welcome = buildPersonalizedWelcome(activeLead.firstName);
    const resetMessages = [welcome];
    setMessages(resetMessages);
    setSuggestions(metadata.suggestedQuestions);
    persistMessagesToLead(resetMessages);
    chatInputRef.current?.focus();
  };

  const primaryWhatsAppUrl = activeLead
    ? buildWhatsAppEnquiryUrl(activeLead, activeLead.latestEnquiry)
    : '#';

  return (
    <div className="ws-chat-root">
      <AnimatePresence>
        {open && (
          <motion.section
            id="ws-studio-chatbot-window"
            className="ws-chat-window"
            role="dialog"
            aria-label="WHITE SPACE Studio Assistant"
            data-lenis-prevent
            initial={{
              opacity: 0,
              y: prefersReducedMotion ? 0 : 18,
              scale: prefersReducedMotion ? 1 : 0.96,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: prefersReducedMotion ? 0 : 14,
              scale: prefersReducedMotion ? 1 : 0.96,
            }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header */}
            <header className="ws-chat-header">
              <div className="ws-chat-header__brand">
                <span className="ws-chat-header__emblem" aria-hidden="true">
                  <svg viewBox="0 0 46 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="10,34 27,28 40,35 21,39" fill="#A88B63" fillOpacity="0.34" />
                    <path d="M10 34V6L27 12.5V28" stroke="#F7F7F5" strokeWidth="2.2" strokeLinecap="square" />
                    <path d="M27 12.5V28" stroke="#D9BE97" strokeWidth="1.2" />
                  </svg>
                </span>
                <div className="ws-chat-header__meta">
                  <h2 className="ws-chat-header__title font-display">WHITE SPACE Assistant</h2>
                  <span className="ws-chat-header__status">
                    {activeLead ? `Connected · ${activeLead.firstName}` : 'Studio Registration'}
                  </span>
                </div>
              </div>

              <div className="ws-chat-header__actions">
                {activeLead && (
                  <button
                    type="button"
                    onClick={handleRestartConversation}
                    className="ws-chat-header__btn"
                    aria-label="Restart conversation"
                    title="Restart conversation"
                  >
                    <RotateCcw size={15} strokeWidth={1.7} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="ws-chat-header__btn"
                  aria-label="Close studio assistant"
                  title="Close (Esc)"
                >
                  <X size={17} strokeWidth={1.7} />
                </button>
              </div>
            </header>

            {!activeLead ? (
              /* Mandatory Visitor Registration Gate */
              <div className="ws-chat-reg" data-lenis-prevent>
                <div className="ws-chat-reg__intro">
                  <span className="ws-chat-reg__eyebrow">WHITE SPACE · DESIGN AND BUILD</span>
                  <h3 className="ws-chat-reg__heading font-display">Begin Your Studio Consultation</h3>
                  <p className="ws-chat-reg__copy">
                    Welcome to WHITE SPACE! We&apos;d love to help you explore our architecture and design services. Please share your details to get started.
                  </p>
                </div>

                <form onSubmit={handleRegistrationSubmit} noValidate className="ws-chat-reg__form">
                  <div className="ws-chat-field">
                    <label htmlFor="ws-chat-fullname">
                      Full Name <span>*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="ws-chat-fullname"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g., Aarav Patel"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (formErrors.fullName) setFormErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      aria-invalid={Boolean(formErrors.fullName)}
                      aria-describedby={formErrors.fullName ? 'err-fullname' : undefined}
                    />
                    {formErrors.fullName && (
                      <p id="err-fullname" className="ws-chat-field__err" role="alert">
                        {formErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="ws-chat-field">
                    <label htmlFor="ws-chat-mobile">
                      Mobile Number (with country code) <span>*</span>
                    </label>
                    <div className="ws-chat-phone-row">
                      <select
                        aria-label="Country code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="ws-chat-country-select"
                      >
                        {COUNTRY_CODE_OPTIONS.map((opt) => (
                          <option key={opt.code} value={opt.code}>
                            {opt.code}
                          </option>
                        ))}
                      </select>
                      <input
                        id="ws-chat-mobile"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        placeholder="9876543210"
                        value={mobileDigits}
                        onChange={(e) => {
                          setMobileDigits(e.target.value);
                          if (formErrors.mobileNumber) {
                            setFormErrors((p) => ({ ...p, mobileNumber: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(formErrors.mobileNumber)}
                        aria-describedby={formErrors.mobileNumber ? 'err-mobile' : undefined}
                      />
                    </div>
                    {formErrors.mobileNumber && (
                      <p id="err-mobile" className="ws-chat-field__err" role="alert">
                        {formErrors.mobileNumber}
                      </p>
                    )}
                  </div>

                  <div className="ws-chat-field">
                    <label htmlFor="ws-chat-email">
                      Email Address <span>*</span>
                    </label>
                    <input
                      id="ws-chat-email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formErrors.email) setFormErrors((p) => ({ ...p, email: undefined }));
                      }}
                      aria-invalid={Boolean(formErrors.email)}
                      aria-describedby={formErrors.email ? 'err-email' : undefined}
                    />
                    {formErrors.email && (
                      <p id="err-email" className="ws-chat-field__err" role="alert">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div className="ws-chat-consent">
                    <label className="ws-chat-consent__label">
                      <input
                        type="checkbox"
                        checked={consentAccepted}
                        onChange={(e) => {
                          setConsentAccepted(e.target.checked);
                          if (formErrors.consentAccepted) {
                            setFormErrors((p) => ({ ...p, consentAccepted: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(formErrors.consentAccepted)}
                      />
                      <span>
                        I agree to share these details so WHITE SPACE can personalize studio answers and assist with WhatsApp or contact enquiries in accordance with our{' '}
                        <Link
                          to="/privacy-policy"
                          onClick={() => setOpen(false)}
                          className="ws-chat-consent__link"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {formErrors.consentAccepted && (
                      <p className="ws-chat-field__err" role="alert">
                        {formErrors.consentAccepted}
                      </p>
                    )}
                  </div>

                  <p className="ws-chat-reg__privacy-note">
                    <Lock size={12} aria-hidden="true" />
                    <span>
                      Your details stay in your current browser session and are not shared with third parties without your action.
                    </span>
                  </p>

                  <button type="submit" className="ws-chat-reg__submit">
                    <span>Start Conversation</span>
                    <ArrowRight size={15} />
                  </button>
                </form>
              </div>
            ) : (
              /* Registered Active Chatbot Interface */
              <>
                <div className="ws-chat-wa-strip">
                  <span className="ws-chat-wa-strip__note">Prefer direct team assistance?</span>
                  <a
                    href={primaryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ws-chat-wa-btn ws-chat-wa-btn--compact"
                  >
                    <MessageCircle size={14} strokeWidth={2} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                {/* Message Feed */}
                <div
                  className="ws-chat-messages"
                  data-lenis-prevent
                  role="log"
                  aria-live="polite"
                  aria-relevant="additions"
                >
                  {messages.map((msg) => (
                    <div key={msg.id} className={`ws-chat-msg ws-chat-msg--${msg.sender}`}>
                      {msg.sender === 'assistant' && msg.category && (
                        <span className="ws-chat-msg__cat">{msg.category}</span>
                      )}
                      <div className="ws-chat-msg__bubble">
                        <p>{msg.text}</p>

                        {(msg.showWhatsAppCta || (msg.actions && msg.actions.length > 0)) && (
                          <div className="ws-chat-msg__links">
                            {msg.showWhatsAppCta && (
                              <a
                                href={buildWhatsAppEnquiryUrl(activeLead, msg.enquiryForWhatsApp)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ws-chat-wa-btn"
                              >
                                <MessageCircle size={14} strokeWidth={2} />
                                <span>Chat on WhatsApp</span>
                              </a>
                            )}

                            {msg.actions?.map((act) =>
                              act.to ? (
                                <Link
                                  key={`${msg.id}-${act.label}`}
                                  to={act.to}
                                  onClick={() => {
                                    if (window.innerWidth < 640) setOpen(false);
                                  }}
                                  className="ws-chat-msg__chip"
                                >
                                  <span>{act.label}</span>
                                  <ArrowUpRight size={12} />
                                </Link>
                              ) : act.href ? (
                                <a
                                  key={`${msg.id}-${act.label}`}
                                  href={act.href}
                                  className="ws-chat-msg__chip"
                                >
                                  <span>{act.label}</span>
                                  <ArrowUpRight size={12} />
                                </a>
                              ) : null
                            )}
                          </div>
                        )}
                      </div>
                      <time className="ws-chat-msg__time">{msg.timestamp}</time>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="ws-chat-msg ws-chat-msg--assistant" aria-label="Assistant is typing">
                      <div className="ws-chat-msg__bubble ws-chat-typing">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  )}

                  <div ref={scrollEndRef} />
                </div>

                {/* Suggested Quick Prompts */}
                <div className="ws-chat-suggestions" aria-label="Suggested questions">
                  <div className="ws-chat-suggestions__label">
                    <Sparkles size={11} />
                    <span>Suggested</span>
                  </div>
                  <div className="ws-chat-suggestions__row" data-lenis-prevent>
                    {suggestions.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendQuestion(q)}
                        disabled={isTyping}
                        className="ws-chat-suggestion-btn"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input Form */}
                <form onSubmit={handleChatSubmit} className="ws-chat-input-bar">
                  <input
                    ref={chatInputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about services, projects, process..."
                    aria-label="Ask WHITE SPACE Studio Assistant"
                    className="ws-chat-input"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isTyping}
                    className="ws-chat-send-btn"
                    aria-label="Send question"
                  >
                    <Send size={15} strokeWidth={1.8} />
                  </button>
                </form>
              </>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Bottom-Right Launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`ws-chat-launcher ${open ? 'is-open' : ''}`}
        aria-label={open ? 'Close WHITE SPACE Studio Assistant' : 'Open WHITE SPACE Studio Assistant'}
        aria-expanded={open}
        aria-controls="ws-studio-chatbot-window"
      >
        <span className="ws-chat-launcher__icon" aria-hidden="true">
          {open ? <X size={19} strokeWidth={1.7} /> : <MessageSquare size={19} strokeWidth={1.7} />}
        </span>
        <span className="ws-chat-launcher__text">
          {open ? 'Close Chat' : 'Studio Guide'}
        </span>
      </button>
    </div>
  );
}
