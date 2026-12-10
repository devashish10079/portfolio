import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import Projects from '@/components/Projects';
import Services from '@/components/Services';
import PortfolioAssistant from '@/components/PortfolioAssistant';
import Contact from '@/components/Contact';
import './portfolio.css';

const github = 'https://github.com/devashish10079';
const linkedin = 'https://linkedin.com/in/devashish-kumar-0a8295253/';

const Index = () => (
  <div className="portfolio">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="portfolio-header">
      <div className="portfolio-shell header-inner">
        <a className="portfolio-brand" href="#home">
          <span aria-hidden="true">D</span>
          Devashish
        </a>
        <nav aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>

    <main id="main-content" tabIndex={-1}>
      <section id="home" className="portfolio-shell portfolio-hero" aria-labelledby="intro">
        <div>
          <p className="portfolio-label">Full-stack developer · AI/ML student</p>
          <h1 id="intro">Devashish</h1>
          <p className="portfolio-intro">
            I build web applications and developer tools. My recent work helps people
            explore codebases and trace AI answers back to their sources.
          </p>
          <div className="portfolio-actions">
            <a className="portfolio-button" href="#projects">View my work <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="portfolio-button secondary" href="#contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <aside className="portfolio-profile" aria-label="Profile">
          <img src="/devashish-profile.webp" width="96" height="96" alt="Devashish" />
          <p>B.Tech in Artificial Intelligence &amp; Machine Learning</p>
          <span>Mirai School of Technology · India</span>
          <div className="portfolio-socials">
            <a href={github}><Github size={16} aria-hidden="true" /> GitHub</a>
            <a href={linkedin}><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
          </div>
        </aside>
      </section>

      <Projects />

      <section id="about" className="portfolio-shell portfolio-about" aria-labelledby="about-title">
        <div>
          <h2 id="about-title">About me</h2>
          <p>
            I study AI and machine learning at Mirai School of Technology while building
            full-stack web applications and experimenting with Android development. I’m open
            to remote internships and scoped web development projects.
          </p>
        </div>
        <div id="skills" className="portfolio-skills">
          <h3>Technical skills</h3>
          <dl>
            <div><dt>Web</dt><dd>React, Next.js, TypeScript, Node.js, Express</dd></div>
            <div><dt>Data</dt><dd>Python, PostgreSQL, MongoDB, Supabase</dd></div>
            <div><dt>Android</dt><dd>Kotlin, Jetpack Compose</dd></div>
          </dl>
        </div>
      </section>

      <Services />
      <Contact />
    </main>

    <footer className="portfolio-shell portfolio-footer">
      <span>© {new Date().getFullYear()} Devashish</span>
      <a href="#home">Back to top ↑</a>
    </footer>
    <PortfolioAssistant />
  </div>
);

export default Index;
