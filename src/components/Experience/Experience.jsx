import { experience, education } from '../../data/portfolioData';
import Reveal from '../Reveal/Reveal';
import './Experience.css';

export default function Experience() {
  return (
    <section className="section log" id="log">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-index">
              <b>03</b> / OPERATION LOG
            </div>
            <h2 className="section-title">
              A record, <em>not a résumé.</em>
            </h2>
          </div>
          <p className="section-note">
            Where I am now and what I am actually doing there — written as a log, because a list of
            buzzwords would be a waste of your time.
          </p>
        </div>

        <div className="log-list">
          {experience.map((item) => (
            <Reveal className="log-row" key={`${item.company}-${item.title}`}>
              <div className="log-date mono-sm">
                <span className="log-node" aria-hidden="true" />
                {item.date}
                <small>{item.location}</small>
              </div>
              <div className="log-body">
                <h3>
                  {item.title} <span>@ {item.company}</span>
                </h3>
                <p>{item.description}</p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal className="log-row">
            <div className="log-date mono-sm">
              <span className="log-node" aria-hidden="true" />
              2024 — 2028
              <small>MAIT · DELHI</small>
            </div>
            <div className="log-body">
              <h3>
                {education[0].degree} <span>@ {education[0].school}</span>
              </h3>
              <p>
                {education[0].date}. {education[0].detail}. Coursework and practice in data
                structures, DBMS and object-oriented design, applied to full-stack projects.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
