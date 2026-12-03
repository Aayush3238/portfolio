import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {
  personalInfo,
  heroHeadline,
  heroIntro,
  projects,
  experience,
  education,
  skillGroups,
  socials,
} from './src/data/portfolioData.js'

const escapeHtml = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (ch) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[ch]
  )

// The app is client-rendered, so without this build step crawlers only ever see
// an empty #root. Emit a static copy of the real page content and a Person
// schema from the same src/data source of truth the UI reads.
function portfolioSeo() {
  return {
    name: 'portfolio-seo',
    apply: 'build',
    transformIndexHtml(html) {
      const projectList = projects
        .map((project) => {
          const stack = project.tech.length ? project.tech.join(', ') : 'design stage'
          return `
          <li>
            <h3>${escapeHtml(project.title)} — ${escapeHtml(project.status)}</h3>
            <p>${escapeHtml(project.tagline)}</p>
            <p>${escapeHtml(project.problem)}</p>
            <p>Built with ${escapeHtml(stack)}.</p>
          </li>`
        })
        .join('')

      const experienceList = experience
        .map(
          (item) => `
          <li>
            <h3>${escapeHtml(item.title)} at ${escapeHtml(item.company)} — ${escapeHtml(item.date)}</h3>
            <p>${escapeHtml(item.description)}</p>
            <ul>${item.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>
          </li>`
        )
        .join('')

      const skills = skillGroups
        .map((group) => `<p>${escapeHtml(group.title)}: ${escapeHtml(group.items.join(', '))}.</p>`)
        .join('')

      const socialLinks = socials
        .map((social) => `<a href="${escapeHtml(social.url)}">${escapeHtml(social.label)}</a>`)
        .join(' · ')

      const prerender = `
      <h1>${escapeHtml(personalInfo.name)} — ${escapeHtml(personalInfo.role)}</h1>
      <p>${escapeHtml(heroHeadline.line1)} ${escapeHtml(heroHeadline.line2)}</p>
      <p>${escapeHtml(heroIntro)}</p>
      <p>Based in ${escapeHtml(personalInfo.location)}. Currently a software developer intern at Nexera and a B.Tech computer science student at ${escapeHtml(education[0].school)}, class of 2028.</p>

      <h2>Selected systems</h2>
      <p>Full-stack products, real-time systems, generative AI and agentic tools. Two projects are live in production, one is built without a public URL, and two are documented designs still in development.</p>
      <ol>${projectList}
      </ol>

      <h2>Skills</h2>
      ${skills}

      <h2>Experience</h2>
      <ul>${experienceList}
      </ul>
      <h3>${escapeHtml(education[0].degree)} — ${escapeHtml(education[0].school)}, ${escapeHtml(education[0].date)}</h3>

      <h2>Activity</h2>
      <p>GitHub and LeetCode contribution history is loaded live from each platform in the app.</p>

      <h2>Contact</h2>
      <p>Open to SDE, full-stack and AI roles. Email <a href="mailto:${escapeHtml(personalInfo.email)}">${escapeHtml(personalInfo.email)}</a>.</p>
      <p>${socialLinks}</p>`

      const person = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: personalInfo.name,
        jobTitle: personalInfo.role,
        description:
          'Full-stack engineer building generative and agentic AI systems and production web products.',
        email: `mailto:${personalInfo.email}`,
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: education[0].school,
        },
        sameAs: [personalInfo.github, personalInfo.linkedin, personalInfo.leetcode],
        knowsAbout: skillGroups.flatMap((group) => group.items),
      }

      return html
        .replace(
          '</head>',
          `    <script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>\n  </head>`
        )
        .replace('<div id="root"></div>', `<div id="root">${prerender}</div>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), portfolioSeo()],
})
