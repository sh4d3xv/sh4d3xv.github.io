import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const items = [
  'Web interfaces',
  'Android tools',
  'Local-first apps',
  'AI workflows',
  'Design systems',
  'Small systems',
];

function Group() {
  return (
    <div className="ticker-group">
      {[...items, ...items].map((item, index) => (
        <span className="ticker-item" key={`${item}-${index}`}>
          {item}
          <span className="ticker-mark" />
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`ticker${paused ? ' is-paused' : ''}`}>
      <p className="sr-only">Areas of practice: {items.join(', ')}.</p>
      <div className="ticker-track" aria-hidden="true">
        <Group />
        <Group />
      </div>
      <button
        className="ticker-pause"
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? 'Resume the scrolling text' : 'Pause the scrolling text'}
      >
        {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      </button>
    </div>
  );
}
