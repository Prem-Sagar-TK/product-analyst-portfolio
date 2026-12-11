import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { beyond, leadershipStats } from '../data/content.js';
import './Beyond.css';

export default function Beyond() {
  return (
    <Section
      id="leadership"
      index="05"
      eyebrow="Leadership"
      title="Running teams, budgets and sponsors"
      intro="Outside the startup, I ran student organisations at IIIT Dharwad with real money and real deadlines."
    >
      <Reveal className="beyond__stats card">
        {leadershipStats.map(([value, label]) => (
          <div key={label}>
            <b>{value}</b>
            <span>{label}</span>
          </div>
        ))}
      </Reveal>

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
