import Reveal from './Reveal.jsx';
import './Section.css';

// Two-column section: sticky title on the left, content on the right.
export default function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`.trim()}>
      <Reveal className="section__side">
        <p className="eyebrow">
          {index} — {eyebrow}
        </p>
        {title && <h2 className="display">{title}</h2>}
        {intro && <p className="section__intro">{intro}</p>}
      </Reveal>
      <div className="section__body">{children}</div>
    </section>
  );
}
