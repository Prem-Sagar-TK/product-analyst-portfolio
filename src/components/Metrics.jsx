import Reveal from './Reveal.jsx';
import { metrics } from '../data/content.js';
import './Metrics.css';

export default function Metrics() {
  return (
    <Reveal className="metrics" aria-label="Key numbers">
      {metrics.map(([value, label]) => (
        <div className="metrics__item" key={value}>
          <b>{value}</b>
          <span>{label}</span>
        </div>
      ))}
    </Reveal>
  );
}
