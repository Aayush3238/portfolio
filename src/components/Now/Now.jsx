import { projects } from '../../data/portfolioData';
import './Now.css';

const now = projects.filter((project) => project.status === 'In development');

export default function Now() {
  return (
    <section className="now" id="now">
      <div className="container">
        <div className="now-head">
          <span className="mono">Currently building / 2026</span>
          <span className="mono now-head-right">Ideas in progress — honestly labelled</span>
        </div>
        <div className="now-grid">
          {now.map((project, i) => (
            <div className="now-item" key={project.slug}>
              <span className="now-num mono">0{i + 1}</span>
              <div>
                <h3>{project.title}</h3>
                <p>{project.tagline}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
