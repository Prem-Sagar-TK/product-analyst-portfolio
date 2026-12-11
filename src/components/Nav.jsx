import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/content.js';
import './Nav.css';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // Track scrolled state and highlight the nav section at the upper reading line.
  useEffect(() => {
    const sections = navLinks.map(([id]) => document.getElementById(id)).filter(Boolean);
    const hero = document.querySelector('.hero');

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 8);

      const triggerY = Math.min(window.innerHeight * 0.3, 210);
      if (y <= 8 || (hero && hero.getBoundingClientRect().bottom > triggerY)) {
        setActive('');
        return;
      }

      const current = sections.find((s) => {
        const { top, bottom } = s.getBoundingClientRect();
        return top <= triggerY && bottom > triggerY;
      });
      setActive(current ? current.id : '');
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <a href="#" className="nav__logo" onClick={close}>{profile.shortName}</a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} onClick={close}>
              {label}
            </a>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener" onClick={close}>Resume</a>
          <a href="#contact" className="nav__cta" onClick={close}>Get in touch</a>
        </nav>

        <button
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
