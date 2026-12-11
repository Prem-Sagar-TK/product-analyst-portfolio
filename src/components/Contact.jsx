import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { ArrowIcon } from './Icons.jsx';
import { profile } from '../data/content.js';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Reveal as="section" id="contact" className="contact">
      <div>
        <p className="eyebrow">Contact</p>
        <h2 className="contact__title">Building something early? I'd like to help.</h2>
        <p className="contact__text">The quickest way to reach me is email. I reply within a day.</p>
        <button className="contact__copy" onClick={copyEmail}>
          {copied ? 'Copied to clipboard ✓' : 'Copy email address'}
        </button>
      </div>

      <ul className="contact__links">
        <li><a href={`mailto:${profile.email}`}>{profile.email}<span>Email <ArrowIcon /></span></a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener">in/prem-sagar-t-k<span>LinkedIn <ArrowIcon /></span></a></li>
        <li><a href={profile.github} target="_blank" rel="noopener">Prem-Sagar-TK<span>GitHub <ArrowIcon /></span></a></li>
        <li><a href={profile.resume} target="_blank" rel="noopener">Resume (PDF)<span>Download <ArrowIcon /></span></a></li>
      </ul>
    </Reveal>
  );
}
