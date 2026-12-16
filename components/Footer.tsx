import { ArrowUp, ArrowUpRight, Github, Mail, Send } from 'lucide-react';
import { siteConfig } from '../data/config';
import { socialLinks } from '../data/social';

export function Footer() {
  const year = new Date().getFullYear();
  const { profile } = siteConfig;

  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <div className="footer-brand">
          <a className="footer-wordmark" href="#home" translate="no">
            SH<span className="brand-num">4</span>D<span className="brand-num">3</span>X<span className="brand-dot">.</span>
          </a>
          <p>Independent developer / Web, software, AI</p>
        </div>
        <div className="footer-meta">
          <p className="footer-copy">© {year} SH4D3X</p>
          <p className="footer-availability"><i className="status-dot" aria-hidden="true" />{profile.status}</p>
        </div>
        <div className="footer-actions">
          <a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={13} aria-hidden="true" />GitHub<ArrowUpRight size={11} aria-hidden="true" /></a>
          <a href={`mailto:${socialLinks.email}`}><Mail size={13} aria-hidden="true" />Email</a>
          <a href={socialLinks.telegramUrl} target="_blank" rel="noreferrer"><Send size={13} aria-hidden="true" />Telegram<ArrowUpRight size={11} aria-hidden="true" /></a>
          <a href="#home" className="back-to-top">Back to top <ArrowUp size={12} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
