import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { stagger } from '../lib/motion';

const experiments = [
  {
    title: 'Interface studies',
    label: 'Study',
    description: 'Layout, type, and interaction tests built to answer a specific question.',
    state: 'Ongoing',
  },
  {
    title: 'Local-first tools',
    label: 'Prototype',
    description: 'Small apps that keep data on the device and stay useful without a network.',
    state: 'Ongoing',
  },
  {
    title: 'AI workflows',
    label: 'Tooling',
    description: 'Practical attempts to use models in everyday development without adding noise.',
    state: 'Exploring',
  },
  {
    title: 'Open source',
    label: 'Code',
    description: 'Reusable fragments and code pulled from discarded prototypes.',
    state: 'Ongoing',
  },
];

export function Experiments() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experiments" className="section experiments-section" aria-labelledby="experiments-title">
      <div className="page-width">
        <SectionHeading
          id="experiments-title"
          title="What I’m testing."
          description="Small studies that do not need to become products."
        />

        <div className="experiment-list">
          {experiments.map((item, index) => {
            const isOpen = open === index;
            return (
              <article
                className={`experiment${isOpen ? ' is-open' : ''}`}
                key={item.title}
                data-reveal
                style={stagger(index, 60)}
              >
                <h3 className="experiment-heading">
                  <button
                    className="experiment-toggle"
                    type="button"
                    id={`experiment-toggle-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`experiment-panel-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span className="experiment-name">
                      <span className="experiment-label">{item.label}</span>
                      <span className="experiment-title">{item.title}</span>
                    </span>
                    <span className="experiment-state">
                      <i className="status-dot" aria-hidden="true" />
                      {item.state}
                    </span>
                    <span className="experiment-icon" aria-hidden="true"><Plus size={18} /></span>
                  </button>
                </h3>

                <div
                  className="experiment-panel"
                  id={`experiment-panel-${index}`}
                  role="region"
                  aria-labelledby={`experiment-toggle-${index}`}
                  aria-hidden={!isOpen}
                >
                  <div className="experiment-panel-inner">
                    <p>{item.description}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="experiment-footnote">Small by design. Experiments stay useful only while they answer a question.</p>
      </div>
    </section>
  );
}
