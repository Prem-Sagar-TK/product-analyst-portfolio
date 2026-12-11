import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { beyond } from '../data/content.js';
import './Beyond.css';

export default function Beyond() {
  return (
    <Section id="beyond" index="05" eyebrow="Beyond work" title="Leadership & education.">
      <div className="beyond">
        {beyond.map((item, i) => (
          <Reveal key={item.title} className="beyond__item card" delay={(i % 2) * 60}>
            <span className="beyond__when">{item.when}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
