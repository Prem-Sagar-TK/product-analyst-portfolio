import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { experience } from '../data/content.js';
import './Experience.css';

export default function Experience() {
  return (
    <Section
      id="experience"
      index="01"
      eyebrow="Experience"
      title="From user calls to shipped fixes."
      intro="I own the loop end to end: hear the problem, size it, build it, measure it."
    >
      <Reveal className="exp card">
        <div className="exp__head">
          <h3>{experience.title}</h3>
          <span className="exp__when">{experience.when}</span>
        </div>
        <p className="exp__org">{experience.org}</p>
        <ol className="exp__steps">
          {experience.steps.map(([step, text], i) => (
            <li key={step}>
              <span className="exp__num">0{i + 1}</span>
              <h4>{step}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
