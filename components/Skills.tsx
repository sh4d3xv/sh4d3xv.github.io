import { siteConfig } from '../data/config';
import { SectionHeading } from './SectionHeading';
import { stagger } from '../lib/motion';

export function Skills() {
  const { skills } = siteConfig;

  return (
    <section id="stack" className="section stack-section" aria-labelledby="stack-title">
      <div className="page-width">
        <SectionHeading
          id="stack-title"
          title="Tools I reach for."
          description="The working set behind the projects above."
        />

        <div className="stack-ledger">
          {skills.map((category, index) => (
            <article className="stack-row" key={category.title} data-reveal style={stagger(index)}>
              <div className="stack-name">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
              <ul className="chip-row" aria-label={`${category.title} skills`}>
                {category.skills.map((skill) => <li className="chip" key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="stack-note">The list changes as projects do.</p>
      </div>
    </section>
  );
}
