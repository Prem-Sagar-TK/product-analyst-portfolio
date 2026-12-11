import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { toolkit } from '../data/content.js';
import './Toolkit.css';

export default function Toolkit() {
  return (
    <Section id="toolkit" index="04" eyebrow="Toolkit" title="What I work with.">
      <div className="toolkit">
        {toolkit.map(([group, items], i) => (
          <Reveal key={group} className="toolkit__card card" delay={(i % 3) * 60}>
            <h3>{group}</h3>
            <ul>
              {items.map((item) => (
                <li key={item} className="chip">{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
