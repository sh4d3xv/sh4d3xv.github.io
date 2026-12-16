import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { socialLinks } from '../data/social';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')]
      .filter((section) => navLinks.some((link) => link.href === `#${section.id}`));
    let frame = 0;

    const updateNavigation = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);

      const activationLine = window.innerHeight * 0.38;
      let currentSection = sections[0]?.id ?? 'home';
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= activationLine) currentSection = section.id;
      });
      setActiveSection(currentSection);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateNavigation);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', isOpen);
    return () => document.body.classList.remove('menu-open');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const menu = menuRef.current;
    const menuLinks = [...(menu?.querySelectorAll<HTMLElement>('a[href]') ?? [])];
    menuLinks[0]?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== 'Tab' || menuLinks.length === 0) return;

      const index = menuLinks.indexOf(document.activeElement as HTMLElement);
      if (index === -1) {
        event.preventDefault();
        menuLinks[0].focus({ preventScroll: true });
      } else if (event.shiftKey && index === 0) {
        event.preventDefault();
        menuLinks[menuLinks.length - 1].focus({ preventScroll: true });
      } else if (!event.shiftKey && index === menuLinks.length - 1) {
        event.preventDefault();
        menuLinks[0].focus({ preventScroll: true });
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 861px)');
    const onDesktop = () => {
      if (desktopQuery.matches) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onDesktop);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onDesktop);
    };
  }, [isOpen]);

  const active = (href: string) => activeSection === href.slice(1);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="SH4D3X home" translate="no" onClick={() => setIsOpen(false)}>
          SH<span className="brand-num">4</span>D<span className="brand-num">3</span>X<span className="brand-dot">.</span>
        </a>

        <div className="nav-links">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className={`nav-link${active(link.href) ? ' is-active' : ''}`}
              href={link.href}
              aria-current={active(link.href) ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a className="nav-cta" href={socialLinks.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={13} aria-hidden="true" />
        </a>

        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      {isOpen && (
        <nav id="mobile-navigation" ref={menuRef} tabIndex={-1} className="mobile-menu" aria-label="Mobile navigation">
          <div className="mobile-menu-links">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={active(link.href) ? 'is-active' : ''}
                aria-current={active(link.href) ? 'location' : undefined}
                style={{ '--i': index } as CSSProperties}
              >
                {link.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="mobile-menu-utils">
            <p className="mobile-menu-note">Independent developer / Web, software, AI</p>
            <div className="mobile-menu-socials">
              <a href={socialLinks.github} target="_blank" rel="noreferrer" onClick={() => setIsOpen(false)}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href={`mailto:${socialLinks.email}`} onClick={() => setIsOpen(false)}>Email <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href={socialLinks.telegramUrl} target="_blank" rel="noreferrer" onClick={() => setIsOpen(false)}>Telegram <ArrowUpRight size={13} aria-hidden="true" /></a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
