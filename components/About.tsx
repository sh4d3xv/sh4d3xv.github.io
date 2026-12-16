import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/config';
import { socialLinks } from '../data/social';
import { SectionHeading } from './SectionHeading';
import { stagger } from '../lib/motion';

export function About() {
  const { profile } = siteConfig;

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="page-width">
        <SectionHeading
          id="about-title"
          title="A practice in progress."
          description="Web interfaces, Android tools, and the systems in between."
        />

        <div className="about-grid">
          <div className="about-main">
            <p className="about-lede" data-reveal>{profile.aboutStatement}</p>
            <p className="about-body" data-reveal style={stagger(1, 90)}>{profile.aboutBody}</p>
            <p className="about-signature" data-reveal style={stagger(2, 90)}>
              <span className="signature-line" aria-hidden="true" />SH4D3X / Independent developer
            </p>
          </div>

          <dl className="about-facts" data-reveal style={stagger(1, 90)}>
            <div className="about-fact">
              <dt>Practice</dt>
              <dd>{profile.interests.join(', ')}</dd>
            </div>
            <div className="about-fact">
              <dt>Approach</dt>
              <dd>{profile.philosophy}</dd>
            </div>
            <div className="about-fact">
              <dt>Currently</dt>
              <dd>{profile.learning.join(', ')}</dd>
            </div>
            <div className="about-fact">
              <dt>Elsewhere</dt>
              <dd>
                <a className="text-link" href={socialLinks.github} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <a className="text-link" href={`mailto:${socialLinks.email}`}>
                  Email <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
