import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import Nav from './components/Nav/Nav';
import Hero from './components/Hero/Hero';
import Projects from './components/Projects/Projects';
import Profile from './components/Profile/Profile';
import Experience from './components/Experience/Experience';
import Activity from './components/Activity/Activity';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import ProjectPage from './components/ProjectPage/ProjectPage';
import Preloader from './components/Preloader/Preloader';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import Marquee from './components/Marquee/Marquee';
import { projects } from './data/portfolioData';

const Backdrop3D = lazy(() => import('./components/Backdrop3D/Backdrop3D'));

const BASE_TITLE = 'Aayush Kumar | Full Stack Developer building AI-powered tools';

function parseRoute(hash) {
  const match = /^#\/project\/([a-z0-9-]+)/i.exec(hash || '');
  if (match) {
    const slug = match[1].toLowerCase();
    const project = projects.find((p) => p.slug === slug);
    if (project) return { name: 'project', slug, project };
  }
  return { name: 'home' };
}

export default function App() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  const [entered, setEntered] = useState(false);
  const handleEnter = useCallback(() => setEntered(true), []);

  useEffect(() => {
    document.documentElement.classList.toggle('is-entered', entered);
  }, [entered]);

  useEffect(() => {
    const onHashChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    const isProject = /^#\/project\//.test(hash);
    const sectionId = /^#([a-z-]+)$/i.exec(hash)?.[1];
    const section = sectionId ? document.getElementById(sectionId) : null;

    if (section) {
      const root = document.documentElement;
      const prev = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      section.scrollIntoView({ block: 'start' });
      root.style.scrollBehavior = prev;
    } else if (isProject || !hash || hash === '#/') {
      window.scrollTo(0, 0);
    }

    document.title =
      route.name === 'project' ? `${route.project.title} | Aayush Kumar` : BASE_TITLE;
  }, [route]);

  const navigate = useCallback((hash) => {
    if (window.location.hash === hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = hash;
  }, []);

  const scrollToSection = useCallback(
    (id) => {
      const scroll = () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      if (route.name !== 'home') {
        navigate('#/');
        setTimeout(scroll, 90);
      } else {
        scroll();
      }
    },
    [route.name, navigate]
  );

  return (
    <>
      <Preloader onEnter={handleEnter} />
      <ScrollProgress />
      <Suspense fallback={null}>
        <Backdrop3D />
      </Suspense>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Nav route={route} scrollToSection={scrollToSection} navigate={navigate} />

      <main id="main-content">
        {route.name === 'project' ? (
          <ProjectPage project={route.project} navigate={navigate} />
        ) : (
          <>
            <Hero scrollToSection={scrollToSection} entered={entered} />
            <Projects navigate={navigate} />
            <Marquee />
            <Profile />
            <Experience />
            <Activity />
            <Contact />
          </>
        )}
      </main>

      <Footer scrollToSection={scrollToSection} />
    </>
  );
}
