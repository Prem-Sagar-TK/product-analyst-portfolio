import { useId, useState } from 'react';
import Reveal from './Reveal.jsx';
import Rich from './Rich.jsx';
import { ArrowIcon } from './Icons.jsx';
import './CaseStudy.css';

export default function CaseStudy({ study, index }) {
  const { kicker, title, question, result, points, tags, demo, code } = study;
  const [open, setOpen] = useState(false);
  const pointsId = useId();

  return (
    <Reveal as="article" className={`case card ${open ? 'is-open' : ''}`}>
      <div className="case__summary">
        <p className="case__kicker">
          {String(index).padStart(2, '0')} · {kicker}
        </p>
        <h3 className="case__title">{title}</h3>
        <p className="case__question">{question}</p>
        <span className="pill">{result}</span>

        <div className="case__footer">
          <ul className="case__tags" aria-label="Tools">
            {tags.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
          <div className="case__links">
            {demo && (
              <a href={demo} target="_blank" rel="noopener">Live demo <ArrowIcon /></a>
            )}
            {code && (
              <a href={code} target="_blank" rel="noopener">Code <ArrowIcon /></a>
            )}
          </div>
        </div>
      </div>

      <div className="case__detail">
      <dl className="case__points" id={pointsId}>
        {points.map(([label, text]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd><Rich text={text} /></dd>
          </div>
        ))}
      </dl>
      {points.length > 1 && (
        <button
          type="button"
          className="case__more"
          aria-expanded={open}
          aria-controls={pointsId}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Show less' : `Read more: ${points.slice(1).map(([l]) => l.toLowerCase()).join(' and ')}`}
          <span aria-hidden="true">{open ? '↑' : '↓'}</span>
        </button>
      )}
      </div>
    </Reveal>
  );
}
