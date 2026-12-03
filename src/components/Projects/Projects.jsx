import { projects } from '../../data/portfolioData';
import Reveal from '../Reveal/Reveal';
import './Projects.css';

const STATUS = {
  Live: { label: 'LIVE', className: 'status status-live' },
  Built: { label: 'BUILT', className: 'status' },
  'In development': { label: 'BUILDING', className: 'status status-build' },
};

export default function Projects({ navigate }) {
  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-index">
              <b>02</b> / SYSTEMS
            </div>
            <h2 className="section-title">
              Selected systems, <em>not slides.</em>
            </h2>
          </div>
          <p className="section-note">
            Five builds, each documented with the problem, the decisions and the honest outcome.
            Two are running in production; the rest are marked as such.
          </p>
        </div>

        <div className="work-list">
          {projects.map((project, i) => {
            const status = STATUS[project.status] || { label: project.status, className: 'status' };
            return (
              <Reveal key={project.slug} delay={i * 0.04}>
                <button
                  className="work-row"
                  onClick={() => navigate(`#/project/${project.slug}`)}
                  aria-label={`Open case study: ${project.title}`}
                >
                  <span className="work-num mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="work-main">
                    <span className="work-title">
                      {project.title}
                      <span className="work-year mono-sm">{project.year}</span>
                    </span>
                    <span className="work-tagline">{project.tagline}</span>
                  </span>
                  <span className="work-stack">
                    {project.tech.length ? (
                      <>
                        {project.tech.slice(0, 3).map((tech) => (
                          <span className="tag" key={tech}>
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="tag">+{project.tech.length - 3}</span>
                        )}
                      </>
                    ) : (
                      <span className="mono-sm muted">DESIGN STAGE</span>
                    )}
                  </span>
                  <span className={status.className}>{status.label}</span>
                  <span className="work-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>

        <div className="work-foot mono-sm">
          <span>END OF INDEX / 05 ENTRIES</span>
          <span>CLICK ANY ROW TO OPEN THE CASE STUDY</span>
        </div>
      </div>
    </section>
  );
}
