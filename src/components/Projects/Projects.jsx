import { projects } from '../../data/portfolioData';
import Reveal from '../Reveal/Reveal';
import ProjectVisual from '../ProjectVisual/ProjectVisual';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import './Projects.css';

const statusClass = (status) =>
  `status ${status === 'Live' ? 'status-live' : ''} work-status`;

function Panel({ project, index, navigate }) {
  return (
    <article
      className={`stack-panel ${project.featured ? 'stack-panel-featured' : ''}`}
      style={{ '--i': index }}
    >
      <div className="container stack-inner">
        <div className="stack-card">
          <div className="stack-meta">
            <div className="stack-top">
              <span className="stack-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="stack-heading">
                {project.kicker && <span className="mono stack-kicker">{project.kicker}</span>}
                <h3 className="stack-title">{project.title}</h3>
              </div>
              <div className="stack-tags">
                <span className={statusClass(project.status)}>{project.status}</span>
                <span className="mono stack-year">{project.year}</span>
              </div>
            </div>

            <p className="stack-statement">{project.tagline}</p>
            <p className="stack-summary">{project.problem}</p>

            {project.tech.length > 0 && (
              <ul className="stack-tech">
                {project.tech.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            <div className="stack-actions">
              <button
                className="btn btn-accent"
                onClick={() => navigate(`#/project/${project.slug}`)}
              >
                Case study <FiArrowUpRight size={14} />
              </button>
              {project.github && (
                <a
                  className="arrow-link"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <FiGithub size={14} />
                </a>
              )}
              {project.live && (
                <a
                  className="arrow-link"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live <FiArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>

          <div className="stack-visual">
            <ProjectVisual variant={project.visual} />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects({ navigate }) {
  return (
    <section id="work" className="section work">
      <div className="container">
        <header className="section-head">
          <Reveal>
            <span className="section-index">
              <b>01</b> Selected work
            </span>
            <h2 className="section-title">
              Shipped, built, and <em>in progress.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="section-note">
              Two products live in production, one AI tool built end to end, and two systems still
              being designed. Each case study states what actually works.
            </p>
          </Reveal>
        </header>
      </div>

      <div className="work-stack">
        {projects.map((project, index) => (
          <Panel key={project.slug} project={project} index={index} navigate={navigate} />
        ))}
      </div>
    </section>
  );
}
