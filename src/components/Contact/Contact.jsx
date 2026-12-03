import { useState } from 'react';
import { personalInfo, socials } from '../../data/portfolioData';
import Reveal from '../Reveal/Reveal';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio signal — ${form.name || 'Hello'}`);
    const body = encodeURIComponent(
      `${form.message || 'Hi Aayush,'}\n\n— ${form.name || '(name)'}\n${form.email || ''}`,
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-index">
          <b>05</b> / SIGNAL
        </div>

        <Reveal>
          <h2 className="contact-title">
            Let&apos;s build
            <br />
            <span className="contact-outline">something</span>
            <br />
            real<span className="sig">.</span>
          </h2>
          <p className="contact-note">
            {personalInfo.availability}. Full-stack roles, AI product work, or a conversation about
            agents that actually earn their keep.
          </p>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-direct">
            <span className="mono muted">DIRECT LINE / 001</span>
            <a className="contact-email" href={`mailto:${personalInfo.email}`}>
              {personalInfo.email} <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-meta mono-sm">
              <span>BASE — {personalInfo.location}</span>
              <span>PHONE — {personalInfo.phone}</span>
              <span>STATUS — OPEN TO WORK</span>
            </div>
            <div className="contact-socials">
              {socials.map((social) => (
                <a
                  className="arrow-link mono"
                  href={social.url}
                  key={social.key}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label} ↗
                </a>
              ))}
              <a className="arrow-link mono" href={personalInfo.resumePath} target="_blank" rel="noopener noreferrer">
                Résumé ↗
              </a>
            </div>
          </Reveal>

          <Reveal className="contact-panel corners" delay={0.1}>
            <div className="contact-panel-head mono">
              <span>TRANSMISSION / COMPOSE</span>
              <span className="dot dot-pulse" />
            </div>
            <form className="contact-form" onSubmit={submit}>
              <label>
                <span className="mono-sm muted">NAME</span>
                <input value={form.name} onChange={update('name')} placeholder="Your name" required />
              </label>
              <label>
                <span className="mono-sm muted">EMAIL</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="you@company.com"
                  required
                />
              </label>
              <label>
                <span className="mono-sm muted">MESSAGE</span>
                <textarea
                  rows="4"
                  value={form.message}
                  onChange={update('message')}
                  placeholder="What are we building?"
                  required
                />
              </label>
              <button className="btn btn-solid" type="submit">
                Open mail client <span aria-hidden="true">↗</span>
              </button>
            </form>
            <span className="mono-sm muted contact-disclaimer">
              COMPOSES A LOCAL MESSAGE — NOTHING IS SENT FROM THIS PAGE.
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
