import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Github, Mail, Send } from 'lucide-react';
import { siteConfig } from '../data/config';
import { socialLinks } from '../data/social';

const waveHeights = [38, 62, 48, 88, 56, 100, 72, 44, 84, 60, 96, 52, 68, 42];

export function Hero() {
  const { profile } = siteConfig;
  const year = new Date().getFullYear();
  const heroRef = useRef<HTMLElement>(null);
  const mascotTimerRef = useRef<number | null>(null);
  const [mascotIsReacting, setMascotIsReacting] = useState(false);

  // Pointer spotlight: one rAF-throttled read/write per move, desktop pointers only.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      hero.style.setProperty('--mx', `${x}px`);
      hero.style.setProperty('--my', `${y}px`);
    };
    const onMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    hero.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      hero.removeEventListener('pointermove', onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => () => {
    if (mascotTimerRef.current !== null) window.clearTimeout(mascotTimerRef.current);
  }, []);

  const greetMascot = () => {
    setMascotIsReacting(true);
    if (mascotTimerRef.current !== null) window.clearTimeout(mascotTimerRef.current);
    mascotTimerRef.current = window.setTimeout(() => {
      setMascotIsReacting(false);
      mascotTimerRef.current = null;
    }, 1100);
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" ref={heroRef}>
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-inner page-width">
        <div className="hero-top">
          <p className="hero-kicker">Independent developer <span>/</span> Web, software, AI</p>
          <p className="hero-status"><span className="status-dot" aria-hidden="true" />{profile.status}</p>
        </div>

        <div className="hero-name-wrap">
          <h1 id="hero-title" className="hero-name" aria-label={profile.displayName} translate="no">
            <span className="hero-line" aria-hidden="true">
              {profile.displayName.split('').map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className={`hero-letter${letter === '4' || letter === '3' ? ' is-accent' : ''}`}
                  style={{ '--i': index } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
          </h1>
          <button
            className={`hero-mascot${mascotIsReacting ? ' is-reacting' : ''}`}
            type="button"
            title="Click for a little wave"
            aria-label={mascotIsReacting ? 'The pixel buddy is waving' : 'Make the pixel buddy wave'}
            onClick={greetMascot}
            onPointerMove={(event) => {
              if (event.pointerType === 'touch') return;
              const bounds = event.currentTarget.getBoundingClientRect();
              const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
              const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
              event.currentTarget.style.setProperty('--look-x', `${(x * 1.2).toFixed(2)}px`);
              event.currentTarget.style.setProperty('--look-y', `${(y * 0.8).toFixed(2)}px`);
            }}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty('--look-x', '0px');
              event.currentTarget.style.setProperty('--look-y', '0px');
            }}
          >
            <svg viewBox="0 0 72 74" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
              <path className="mascot-antenna" d="M36 16V8" />
              <rect className="mascot-antenna-tip" x="32" y="2" width="8" height="6" />
              <path className="mascot-body" d="M24 16h24v6h6v30h-6v6H24v-6h-6V22h6z" />
              <g className="mascot-wave-arm">
                <path className="mascot-arm" d="M18 38h-6v-6H7v-7" />
                <rect className="mascot-arm" x="3" y="18" width="8" height="8" />
              </g>
              <path className="mascot-arm" d="M54 38h6v-5h7" />
              <rect className="mascot-arm" x="63" y="29" width="7" height="7" />
              <rect className="mascot-foot" x="24" y="58" width="8" height="7" />
              <rect className="mascot-foot" x="42" y="58" width="8" height="7" />
              <g className="mascot-eyes">
                <rect className="mascot-eye" x="28" y="34" width="4" height="5" />
                <rect className="mascot-eye" x="40" y="34" width="4" height="5" />
              </g>
              <rect className="mascot-cheek" x="22" y="44" width="5" height="4" />
              <rect className="mascot-cheek" x="45" y="44" width="5" height="4" />
              <path className="mascot-mouth" d="M33 47h2v2h4v-2h2" />
            </svg>
          </button>
          <p className="hero-note" aria-hidden="true">print first, polish later</p>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-statement">{profile.bio}</p>
            <div className="hero-actions">
              <a className="button button-accent" href="#projects">
                See selected work <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="button button-quiet" href="#contact">
                Email me <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <ul className="hero-skills" aria-label="Core technologies">
              {['React', 'TypeScript', 'Kotlin', 'Android'].map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>

          <aside className="signal-card" aria-label="Current focus">
            <div className="signal-top">
              <span>Signal / {year}</span>
              <span className="signal-live"><i className="status-dot" aria-hidden="true" />Live</span>
            </div>
            <p className="signal-label">Currently exploring</p>
            {profile.learning.length > 0 && (
              <div className="signal-viewport" aria-hidden="true">
                <ul
                  className="signal-track"
                  style={{
                    '--roll-count': profile.learning.length,
                    '--roll-distance': `${profile.learning.length * -38}px`,
                  } as CSSProperties}
                >
                  {profile.learning.map((item) => <li key={item}>{item}</li>)}
                  <li>{profile.learning[0]}</li>
                </ul>
              </div>
            )}
            <div className="signal-wave" aria-hidden="true">
              {waveHeights.map((height, index) => (
                <i key={index} style={{ height: `${height}%`, animationDelay: `${index * 0.11}s` }} />
              ))}
            </div>
            <p className="signal-note">{profile.philosophy}</p>
            <p className="sr-only">
              {profile.learning.length > 0
                ? `Currently exploring ${profile.learning.join(', ')}.`
                : 'No current focus listed.'}
            </p>
          </aside>
        </div>

        <div className="hero-meta">
          <div className="hero-socials">
            <a href={socialLinks.github} target="_blank" rel="noreferrer">
              <Github size={14} aria-hidden="true" />GitHub<ArrowUpRight size={11} aria-hidden="true" />
            </a>
            <a href={`mailto:${socialLinks.email}`}>
              <Mail size={14} aria-hidden="true" />Email
            </a>
            <a href={socialLinks.telegramUrl} target="_blank" rel="noreferrer">
              <Send size={14} aria-hidden="true" />Telegram<ArrowUpRight size={11} aria-hidden="true" />
            </a>
          </div>
          <p className="hero-year">Portfolio / {year}</p>
        </div>
      </div>
    </section>
  );
}
