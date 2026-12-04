import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolioData';
import LeetCodeCalendar from '../LeetCodeCalendar/LeetCodeCalendar';
import Reveal from '../Reveal/Reveal';
import './Activity.css';

const GH_CHART = `https://ghchart.rshah.org/${personalInfo.githubUsername}`;
const GH_STREAK = `https://streak-stats.demolab.com/?user=${personalInfo.githubUsername}&theme=dark&hide_border=true`;

export default function Activity() {
  return (
    <section className="section signal" id="signals">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-index">
              <b>04</b> / ACTIVITY
            </div>
            <h2 className="section-title">
              Signals from <em>the workbench.</em>
            </h2>
          </div>
          <p className="section-note">
            Contribution data pulled live from GitHub and LeetCode. No vanity metrics — just a
            record of showing up.
          </p>
        </div>

        <div className="signal-grid">
          <Reveal className="signal-card corners">
            <div className="signal-card-head mono">
              <span>
                <FaGithub /> GITHUB / CONTRIBUTION STREAM
              </span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open GitHub profile"
              >
                <FaExternalLinkAlt />
              </a>
            </div>
            <div className="signal-chart">
              <img src={GH_CHART} alt={`${personalInfo.githubUsername}'s GitHub contribution chart`} loading="lazy" />
            </div>
            <div className="signal-streak">
              <img src={GH_STREAK} alt="GitHub streak statistics" loading="lazy" />
            </div>
            <div className="signal-card-foot mono-sm muted">PUBLIC RECORD / AUTO-UPDATED</div>
          </Reveal>

          <Reveal className="signal-card corners" delay={0.1}>
            <div className="signal-card-head mono">
              <span>LEETCODE / SUBMISSION GRID</span>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LeetCode profile"
              >
                <FaExternalLinkAlt />
              </a>
            </div>
            <LeetCodeCalendar username={personalInfo.leetcodeUsername} />
            <div className="signal-card-foot mono-sm muted">
              LIVE VIA PUBLIC API / {new Date().getFullYear()}
            </div>
          </Reveal>
        </div>

        <div className="signal-links">
          <a className="arrow-link mono" href={personalInfo.github} target="_blank" rel="noopener noreferrer">
            GitHub profile ↗
          </a>
          <a className="arrow-link mono" href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a className="arrow-link mono" href={personalInfo.leetcode} target="_blank" rel="noopener noreferrer">
            LeetCode ↗
          </a>
        </div>
      </div>
    </section>
  );
}
