import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { principles } from '../data/content.js';
import './Approach.css';

export default function Approach() {
  return (
    <Section id="approach" index="03" eyebrow="Approach" title="How I work.">
      <div className="principles">
        {principles.map(([title, text], i) => (
          <Reveal key={title} className="principle" delay={i * 80}>
            <span className="principle__num">0{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
