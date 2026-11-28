import { projects } from '../../data/portfolioData';
import './Marquee.css';

const words = [...new Set(projects.flatMap((project) => project.tech))];

function Row({ hidden = false }) {
  return (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <span className="marquee-item" key={word}>
          {word}
          <i aria-hidden="true">✳</i>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" role="presentation">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
