import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Send, Check, AlertCircle, Loader, Mail } from 'lucide-react';

// Custom icons (not available in this lucide-react version)
const InstagramIcon = ({ size = 14 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const LinkedinIcon = ({ size = 14 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
//  EmailJS Config  — ganti dengan kredensial kamu dari emailjs.com
//  Panduan setup ada di bawah komponen ini
// ─────────────────────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_oevxwxd';
const EMAILJS_TEMPLATE_ID = 'template_rcbzhrf';
const EMAILJS_PUBLIC_KEY  = 'BrTTuVzEtfxhM0qsK';

// GitHub icon SVG
const GithubIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Contact() {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors]     = useState({});
  const [status, setStatus]     = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.from_name.trim())  errs.from_name  = 'Name is required';
    if (!formData.from_email.trim()) {
      errs.from_email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.from_email)) {
      errs.from_email = 'Please enter a valid email';
    }
    if (!formData.subject.trim())  errs.subject  = 'Subject is required';
    if (!formData.message.trim())  errs.message  = 'Message is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setStatus('loading');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name:    formData.from_name,
          email:   formData.from_email,
          title:   formData.subject,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus('success');
      setFormData({ from_name: '', from_email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setErrorMsg('Failed to send. Please try again or email directly.');
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="contact-section section-container" style={{ borderBottom: 'none' }}>

      {/* ── Top Divider Label ── */}
      <div className="contact-eyebrow">
        <span className="contact-eyebrow-line" />
        <span className="contact-eyebrow-text">Let's Collaborate</span>
        <span className="contact-eyebrow-line" />
      </div>

      {/* ── Big Headline ── */}
      <div className="contact-headline-wrap">
        <h2 className="contact-headline">
          Have a project <span className="contact-headline-italic">in mind?</span>
        </h2>
        <p className="contact-subhead">
          Drop me a message and let's build something beautiful together.
        </p>
      </div>

      {/* ── Body: Info + Form ── */}
      <div className="contact-body">

        {/* Left — Info Column */}
        <div className="contact-info">
          <div className="contact-info-block">
            <span className="contact-info-label">EMAIL</span>
            <a href="mailto:fatyakeysha96@gmail.com" className="contact-info-value contact-email-link">
              fatyakeysha96@gmail.com
            </a>
          </div>

          <div className="contact-info-block">
            <span className="contact-info-label">AVAILABILITY</span>
            <span className="contact-info-value" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="availability-dot" />
              Open for projects
            </span>
          </div>

          {/* Socials */}
          <div className="contact-socials">
            <a href="https://www.instagram.com/keity4_4/" target="_blank" rel="noreferrer" className="contact-social-pill" aria-label="Instagram">
              <InstagramIcon size={14} /> Instagram
            </a>
            <a href="https://www.linkedin.com/in/keysha-fatya-37b84b2a0" target="_blank" rel="noreferrer" className="contact-social-pill" aria-label="LinkedIn">
              <LinkedinIcon size={14} /> LinkedIn
            </a>
            <a href="https://github.com/keyshafatyaandrea" target="_blank" rel="noreferrer" className="contact-social-pill" aria-label="GitHub">
              <GithubIcon size={14} /> GitHub
            </a>
          </div>

          {/* Decorative quote */}
          <blockquote className="contact-quote">
            "Turning ideas into digital experiences, one line of code at a time."
          </blockquote>
        </div>

        {/* Right — Form */}
        <div className="contact-form-col">
          <div className="contact-form-card">

            {/* Success State */}
            {status === 'success' ? (
              <div className="form-feedback form-feedback--success">
                <div className="form-feedback-icon">
                  <Check size={28} strokeWidth={2.5} />
                </div>
                <h4 className="form-feedback-title">Message Sent! ✦</h4>
                <p className="form-feedback-text">
                  Thank you for reaching out! I'll get back to you as soon as possible.
                </p>
              </div>

            ) : status === 'error' ? (
              <div className="form-feedback form-feedback--error">
                <div className="form-feedback-icon form-feedback-icon--error">
                  <AlertCircle size={28} strokeWidth={2} />
                </div>
                <h4 className="form-feedback-title">Oops!</h4>
                <p className="form-feedback-text">{errorMsg}</p>
                <button onClick={() => setStatus('idle')} className="btn-outline" style={{ marginTop: '1rem', fontSize: '0.75rem' }}>
                  Try Again
                </button>
              </div>

            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="contact-form" noValidate>

                {/* Row: Name + Email */}
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="from_name">Your Name</label>
                    <input
                      id="from_name"
                      name="from_name"
                      type="text"
                      placeholder="Your Name"
                      value={formData.from_name}
                      onChange={handleChange}
                      className={`form-input ${errors.from_name ? 'form-input--error' : ''}`}
                      autoComplete="name"
                    />
                    {errors.from_name && <span className="form-error">{errors.from_name}</span>}
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="from_email">Email Address</label>
                    <input
                      id="from_email"
                      name="from_email"
                      type="email"
                      placeholder="hello@email.com"
                      value={formData.from_email}
                      onChange={handleChange}
                      className={`form-input ${errors.from_email ? 'form-input--error' : ''}`}
                      autoComplete="email"
                    />
                    {errors.from_email && <span className="form-error">{errors.from_email}</span>}
                  </div>
                </div>

                {/* Subject */}
                <div className="form-field">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Project collaboration / Freelance inquiry..."
                    value={formData.subject}
                    onChange={handleChange}
                    className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                  />
                  {errors.subject && <span className="form-error">{errors.subject}</span>}
                </div>

                {/* Message */}
                <div className="form-field">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project, timeline, budget, and any other details..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-input form-textarea ${errors.message ? 'form-input--error' : ''}`}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-solid contact-submit-btn"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <><Loader size={14} className="spin-icon" /> Sending…</>
                  ) : (
                    <><Send size={14} /> Send Message</>
                  )}
                </button>

                <p className="form-note">
                  <Mail size={11} /> Your message goes directly to my Gmail inbox.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ── Footer Bar ── */}
      <div className="contact-footer-bar">
        <span className="contact-footer-name">Keysha Fatya Andrea.</span>
        <span className="contact-footer-copy">© 2026. All rights reserved.</span>
      </div>

      {/* ── Styles ── */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* Eyebrow */
        .contact-eyebrow {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          margin-bottom: 2.5rem;
        }
        .contact-eyebrow-line {
          flex: 1;
          height: 1px;
          background: var(--line-light);
        }
        .contact-eyebrow-text {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--text-muted);
          white-space: nowrap;
        }

        /* Headline */
        .contact-headline-wrap {
          text-align: center;
          margin-bottom: 4rem;
          max-width: 640px;
          margin-left: auto;
          margin-right: auto;
        }
        .contact-headline {
          font-family: var(--font-serif);
          font-size: clamp(2.8rem, 6vw, 4.5rem);
          font-weight: 500;
          color: var(--text-dark);
          line-height: 1.1;
          margin-bottom: 1rem;
        }
        .contact-headline-italic {
          font-style: italic;
        }
        .contact-subhead {
          font-size: 0.95rem;
          line-height: 1.75;
          color: var(--text-muted);
          max-width: 480px;
          margin: 0 auto;
        }

        /* Body layout */
        .contact-body {
          display: flex;
          gap: 4rem;
          align-items: flex-start;
          flex-wrap: wrap;
          margin-bottom: 5rem;
        }

        /* Info column */
        .contact-info {
          flex: 1 1 260px;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .contact-info-block {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .contact-info-label {
          font-family: var(--font-sans);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .contact-info-value {
          font-size: 0.95rem;
          color: var(--text-dark);
          font-weight: 500;
        }
        .contact-email-link:hover {
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .availability-dot {
          width: 8px;
          height: 8px;
          background: #4caf82;
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 0 3px rgba(76,175,130,0.2);
          animation: pulse-green 2s ease infinite;
        }
        @keyframes pulse-green {
          0%, 100% { box-shadow: 0 0 0 3px rgba(76,175,130,0.2); }
          50%       { box-shadow: 0 0 0 6px rgba(76,175,130,0.08); }
        }

        /* Socials */
        .contact-socials {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .contact-social-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-sans);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          color: var(--text-dark);
          border: 1px solid var(--line-medium);
          padding: 0.4rem 0.85rem;
          border-radius: 2rem;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .contact-social-pill:hover {
          background: var(--text-dark);
          color: var(--bg-cream);
          border-color: var(--text-dark);
        }

        /* Quote */
        .contact-quote {
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
          border-left: 2px solid var(--line-medium);
          padding-left: 1rem;
          margin-top: 0.5rem;
        }

        /* Form column */
        .contact-form-col {
          flex: 1 1 480px;
        }
        .contact-form-card {
          background: var(--white);
          border: 1.5px solid var(--line-medium);
          border-radius: 4px;
          padding: 2.5rem;
          box-shadow: 0 12px 40px rgba(28, 28, 26, 0.04);
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        /* Form row */
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .form-field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .form-label {
          font-family: var(--font-sans);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
        }
        .form-input {
          width: 100%;
          padding: 0.8rem 1rem;
          border-radius: 3px;
          border: 1px solid var(--line-medium);
          background: var(--bg-cream);
          font-family: var(--font-sans);
          font-size: 0.875rem;
          color: var(--text-dark);
          outline: none;
          transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .form-input:focus {
          border-color: var(--text-dark);
          background: var(--white);
          box-shadow: 0 0 0 3px rgba(28,28,26,0.06);
        }
        .form-input--error {
          border-color: #c0392b !important;
        }
        .form-textarea {
          resize: vertical;
          min-height: 120px;
          line-height: 1.6;
        }
        .form-error {
          font-size: 0.7rem;
          color: #c0392b;
          font-weight: 600;
        }

        /* Submit */
        .contact-submit-btn {
          width: 100%;
          justify-content: center;
          padding: 1rem;
          border-radius: 3px;
          font-size: 0.82rem;
          letter-spacing: 0.1em;
          gap: 0.5rem;
          position: relative;
        }
        .contact-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none !important;
        }
        .spin-icon {
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .form-note {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          margin-top: -0.25rem;
        }

        /* Feedback states */
        .form-feedback {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 2.5rem 1rem;
          gap: 0.75rem;
        }
        .form-feedback-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(76, 175, 130, 0.12);
          color: #4caf82;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.5rem;
        }
        .form-feedback-icon--error {
          background: rgba(192,57,43,0.1);
          color: #c0392b;
        }
        .form-feedback-title {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          color: var(--text-dark);
        }
        .form-feedback-text {
          font-size: 0.9rem;
          color: var(--text-muted);
          max-width: 300px;
          line-height: 1.6;
        }

        /* Footer bar */
        .contact-footer-bar {
          border-top: 1px solid var(--line-light);
          padding-top: 2.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .contact-footer-name {
          font-family: var(--font-serif);
          font-size: 1.2rem;
          color: var(--text-dark);
        }
        .contact-footer-copy {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .contact-body { flex-direction: column; gap: 2.5rem; }
          .form-row { grid-template-columns: 1fr; }
          .contact-form-card { padding: 1.5rem; }
          .contact-headline { font-size: 2.5rem; }
        }
        @media (max-width: 480px) {
          .contact-eyebrow-text { font-size: 0.6rem; letter-spacing: 0.08em; }
        }
      `}} />
    </section>
  );
}
