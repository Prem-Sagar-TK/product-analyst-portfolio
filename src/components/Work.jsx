import Reveal from './Reveal.jsx';
import CaseStudy from './CaseStudy.jsx';
import { ArrowIcon } from './Icons.jsx';
import { caseStudies, moreWork } from '../data/content.js';
import './Work.css';

export default function Work() {
  return (
    <section id="work" className="work">
      <div className="work__head">
        <Reveal as="p" className="eyebrow">02 — Selected work</Reveal>
        <Reveal>
          <h2 className="display">Products I've scoped, measured and built.</h2>
          <p className="work__intro">Each one started with a question about users or risk, and ended with a number.</p>
        </Reveal>
      </div>

      {caseStudies.map((study, i) => (
        <CaseStudy key={study.title} study={study} index={i + 1} />
      ))}

      <div className="work__more">
        {moreWork.map((item, i) => (
          <Reveal as="a" key={item.title} className="mini card" href={item.href} target="_blank" rel="noopener" delay={i * 60}>
            <span className="mini__metric">{item.metric}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <span className="mini__cta">{item.cta} <ArrowIcon /></span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
