import { profile } from '../data/content.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="container footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href="#" className="footer__top">Back to top ↑</a>
    </footer>
  );
}
