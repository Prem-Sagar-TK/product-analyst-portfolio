import Reveal from './Reveal.jsx';
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx';
import { profile, snapshot } from '../data/content.js';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__main">
        <Reveal className="hero__status">
          <i aria-hidden="true" />
          {profile.status}
        </Reveal>
        <Reveal as="h1" className="hero__title" delay={60}>
          {profile.name}
          <br />
          <em>{profile.role}.</em>
        </Reveal>
        <Reveal as="p" className="hero__lede" delay={120}>
          {profile.lede.lead} <strong>{profile.lede.strong}</strong> {profile.lede.rest}
        </Reveal>
        <Reveal className="hero__actions" delay={180}>
          <a className="btn btn--primary" href={`mailto:${profile.email}`}><MailIcon />Email me</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener"><LinkedInIcon />LinkedIn</a>
          <a className="btn" href={profile.github} target="_blank" rel="noopener"><GitHubIcon />GitHub</a>
          <a className="btn" href={profile.resume} target="_blank" rel="noopener"><FileIcon />Resume</a>
        </Reveal>
      </div>

      <Reveal as="aside" className="hero__snapshot card" delay={240} aria-label="Snapshot">
        <p className="eyebrow">Snapshot</p>
        <dl>
          {snapshot.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
