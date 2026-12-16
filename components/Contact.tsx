import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { siteConfig } from '../data/config';
import { socialLinks } from '../data/social';
import { SectionHeading } from './SectionHeading';

const copyText = async (text: string) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the legacy path when permissions are denied.
    }
  }

  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.top = '-200px';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  field.setSelectionRange(0, text.length);

  let succeeded = false;
  try {
    succeeded = document.execCommand('copy');
  } catch {
    succeeded = false;
  }
  field.remove();
  return succeeded;
};

export function Contact() {
  const { profile } = siteConfig;
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [formFeedback, setFormFeedback] = useState('');
  const feedbackTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(feedbackTimer.current), []);

  const copyEmail = async () => {
    window.clearTimeout(feedbackTimer.current);
    const succeeded = await copyText(socialLinks.email);
    setCopied(succeeded);
    setCopyError(!succeeded);
    feedbackTimer.current = window.setTimeout(() => {
      setCopied(false);
      setCopyError(false);
    }, succeeded ? 2200 : 2500);
  };

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get('name') ?? '').trim();
    const email = String(values.get('email') ?? '').trim();
    const message = String(values.get('message') ?? '').trim();
    const subject = `Portfolio inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    setFormFeedback('Your email app will open with the message ready to send.');
    window.location.href = `mailto:${socialLinks.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const feedbackMessage = copied
    ? 'Email address copied to clipboard.'
    : copyError
      ? 'Could not copy the email address. Use the email link instead.'
      : '';

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="page-width contact-panel">
        <span className="contact-stamp" aria-hidden="true">Open for work</span>

        <SectionHeading
          id="contact-title"
          title="Let’s make something useful."
          description="Tell me what you’re working on. A short note is enough to get started."
        />

        <div className="contact-grid">
          <div className="contact-main">
            <a className="contact-email" href={`mailto:${socialLinks.email}`}>
              <span className="contact-email-text">{socialLinks.email}</span>
              <ArrowUpRight size={24} aria-hidden="true" />
            </a>
            <div className="contact-actions">
              <button
                className={`copy-email${copied ? ' is-copied' : ''}`}
                type="button"
                onClick={copyEmail}
                aria-label={copied ? 'Email address copied' : copyError ? 'Could not copy email address' : 'Copy email address'}
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? 'Copied' : copyError ? 'Copy unavailable' : 'Copy address'}
              </button>
            </div>

            <form className="contact-form" onSubmit={submitContact}>
              <div className="contact-fields">
                <label className="contact-field">
                  <span>Name</span>
                  <input name="name" type="text" autoComplete="name" maxLength={100} placeholder="Your name" required />
                </label>
                <label className="contact-field">
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required />
                </label>
                <label className="contact-field contact-field-message">
                  <span>Message</span>
                  <textarea name="message" rows={4} maxLength={4000} placeholder="A little about the project..." required />
                </label>
              </div>
              <div className="contact-form-bottom">
                <p>Opens a ready-to-send draft in your email app.</p>
                <button className="button button-accent" type="submit">Prepare email <Mail size={15} aria-hidden="true" /></button>
              </div>
              <p className="sr-only" role="status" aria-live="polite">{formFeedback || feedbackMessage}</p>
            </form>
          </div>

          <aside className="contact-side" aria-label="Other ways to connect">
            <p className="contact-status"><span className="status-dot" aria-hidden="true" />{profile.status}</p>
            <p className="contact-side-label">ELSEWHERE</p>
            <a className="contact-social-link" href={socialLinks.github} target="_blank" rel="noreferrer">
              <span><small>GitHub</small>@sh4d3xv</span><ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="contact-social-link" href={socialLinks.telegramUrl} target="_blank" rel="noreferrer">
              <span><small>Telegram</small>{socialLinks.telegram}</span><Send size={17} aria-hidden="true" />
            </a>
            <a className="contact-social-link" href={`mailto:${socialLinks.email}`}>
              <span><small>Email</small>{socialLinks.email}</span><Mail size={17} aria-hidden="true" />
            </a>
            <p className="contact-note">For collaborations, small focused projects, and thoughtful questions.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
