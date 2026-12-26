import { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Github,
  GitMerge,
  ArrowRight,
  FileSearch,
  FileText,
  Mail,
} from 'lucide-react';
import OpenSource from '@/components/OpenSource';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import {
  buildLocalPortfolioAnswer,
  HERO_FEATURED_PRS,
  OPEN_SOURCE_SUMMARY,
  PROFILE,
  PROJECTS,
} from '@/data/portfolio';
import './cinematic.css';

const NAV_ITEMS = [
  { id: 'selected-work', label: 'Work' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
];

function ProjectCardPreview({ index }: { index: number }) {
  const project = PROJECTS[index];
  if (project.image) {
    return (
      <div className="cin-project-media">
        <img
          src={project.image}
          alt={project.imageAlt ?? project.title}
          loading={index === 0 ? 'eager' : 'lazy'}
          width={640}
          height={360}
        />
      </div>
    );
  }
  if (project.id === 'scansift') {
    return (
      <div className="cin-project-preview" aria-hidden="true">
        <div className="cin-preview-head">
          <FileSearch className="w-4 h-4 text-primary" />
          <span>Local OCR + Hybrid Retrieval</span>
        </div>
        <div className="cin-preview-bars">
          <span>BM25 keyword index</span>
          <span>Trigram TF-IDF cosine</span>
          <span>Page-cited excerpt / abstain</span>
        </div>
      </div>
    );
  }
  return (
    <div className="cin-project-preview" aria-hidden="true">
      <div className="cin-preview-head">
        <GitMerge className="w-4 h-4 text-primary" />
        <span>JWT Auth + RBAC API</span>
      </div>
      <div className="cin-preview-bars">
        <span>React + Vite client</span>
        <span>Express + Mongoose CRUD</span>
        <span>Admin dashboard &amp; ownership</span>
      </div>
    </div>
  );
}

function ResumeDialog({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    return () => {
      if (d.open) d.close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="cin-case"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      aria-labelledby="resume-dialog-title"
    >
      <article>
        <header>
          <span className="cin-kicker">RÉSUMÉ</span>
          <button type="button" aria-label="Close résumé dialog" onClick={close}>
            ×
          </button>
        </header>
        <h2 id="resume-dialog-title">{PROFILE.name}</h2>
        <p className="cin-case-type">{PROFILE.role}</p>
        <p>
          A downloadable PDF résumé has not been published publicly in this repository yet. Below is
          the verified summary matching my current profile — email me for the latest PDF copy.
        </p>

        <h3>Education</h3>
        <p>
          <strong>{PROFILE.education.degree}</strong> — {PROFILE.education.institution} (expected{' '}
          {PROFILE.education.expectedGraduation}, CGPA {PROFILE.education.cgpa}).
        </p>

        <h3>Open Source Snapshot</h3>
        <p>
          {OPEN_SOURCE_SUMMARY.mergedPRs} merged pull requests across{' '}
          {OPEN_SOURCE_SUMMARY.externalProjects} external repositories (CPython, Apache Traffic
          Server, Chart.js, Leaflet, OpenAPI Generator, ReactPress, Apache Airflow, and 4 more).
        </p>

        <h3>Featured Work</h3>
        <ul>
          {PROJECTS.map((p) => (
            <li key={p.id}>
              <strong>{p.shortTitle}</strong> — {p.summary}
            </li>
          ))}
        </ul>

        <div className="cin-actions">
          <a
            className="cin-primary inline-flex items-center gap-2"
            href={`mailto:${PROFILE.email}?subject=R%C3%A9sum%C3%A9%20Request%20-%20Devashish`}
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            Request PDF via Email
          </a>
          <a href="#open-source" onClick={close}>
            Browse merged PRs ↗
          </a>
        </div>
      </article>
    </dialog>
  );
}

function CaseStudy({ index, close }: { index: number; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    return () => {
      if (d.open) d.close();
    };
  }, []);
  const p = PROJECTS[index];
  return (
    <dialog
      ref={dialog}
      className="cin-case"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      aria-labelledby="case-title"
    >
      <article>
        <header>
          <span className="cin-kicker">CASE STUDY / 0{index + 1}</span>
          <button type="button" aria-label="Close case study" onClick={close}>
            ×
          </button>
        </header>
        {p.image && (
          <div className="cin-case-media">
            <img src={p.image} alt={p.imageAlt ?? p.title} width={1280} height={720} />
          </div>
        )}
        <h2 id="case-title">{p.title}</h2>
        <p className="cin-case-type">{p.type}</p>
        <p>{p.summary}</p>
        <h3>Technology stack</h3>
        <div className="cin-case-stack">
          {p.stack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <h3>Workflow</h3>
        <div className="cin-flow">
          {p.workflow.map((t, i) => (
            <div key={t}>
              <small>0{i + 1}</small>
              {t}
            </div>
          ))}
        </div>
        <h3>Key highlights</h3>
        <ul>
          {p.highlights.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="cin-actions">
          <a className="cin-primary" href={`#${p.sectionId}`} onClick={close}>
            Full case study ↗
          </a>
          {p.links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
              {link.label} ↗
            </a>
          ))}
        </div>
      </article>
    </dialog>
  );
}

function Progress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) {
        bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <div className="cin-progress" aria-hidden="true" ref={bar} />;
}

type ChatMessage = {
  q: string;
  a: string;
  sourceHref: string;
  sourceLabel: string;
  mode: 'ai' | 'local';
};

function Chat({ close }: { close: () => void }) {
  const [q, setQ] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'ai' | 'local'>('local');
  const request = useRef<AbortController | null>(null);
  const lastProjectId = useRef<string | null>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    return () => request.current?.abort();
  }, []);

  useEffect(() => {
    messageRef.current?.scrollTo({ top: messageRef.current.scrollHeight, behavior: 'auto' });
  }, [messages, busy]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  const ask = async (input: string) => {
    const trimmed = input.trim();
    if (!trimmed || busy) return;

    const local = buildLocalPortfolioAnswer(trimmed, lastProjectId.current);
    lastProjectId.current = local.projectId;
    let answer = local.answer;
    let responseMode: 'ai' | 'local' = 'local';

    setQ('');
    setError(null);
    setBusy(true);

    const controller = new AbortController();
    request.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 3000);

    try {
      const response = await fetch('/api/portfolio-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed.slice(0, 500),
          history: messages.slice(-4).map((m) => m.q.slice(0, 500)),
        }),
        signal: controller.signal,
      });

      if (response.ok) {
        const data = await response.json();
        if (typeof data.answer === 'string' && data.answer.trim()) {
          answer = data.answer.trim();
          responseMode = 'ai';
        }
      } else if (response.status === 429) {
        setError('Rate limit reached on AI endpoint — showing verified local answer.');
      }
    } catch {
      responseMode = 'local';
    } finally {
      window.clearTimeout(timeoutId);
      setBusy(false);
    }

    setMode(responseMode);
    setMessages((m) => [
      ...m,
      {
        q: trimmed,
        a: answer,
        sourceHref: local.sourceHref,
        sourceLabel: local.sourceLabel,
        mode: responseMode,
      },
    ]);
  };

  return (
    <aside className="cin-chat" role="dialog" aria-label="Portfolio assistant">
      <header>
        <div>
          <strong>Dev AI</strong>
          <small>
            {mode === 'ai'
              ? 'AI-generated from verified portfolio facts'
              : 'Local assistant · verified portfolio data'}
          </small>
        </div>
        <button
          type="button"
          aria-label="Clear conversation"
          onClick={() => {
            request.current?.abort();
            setBusy(false);
            setError(null);
            setMessages([]);
            lastProjectId.current = null;
          }}
        >
          Reset
        </button>
        <button type="button" aria-label="Close chat" onClick={close}>
          ×
        </button>
      </header>

      <div ref={messageRef} className="cin-messages" aria-live="polite">
        <p>
          Hi! Ask about Pulse, ScanSift, Expense Tracker, my 27 merged open-source PRs, skills,
          education, internship availability, or contact info.
        </p>
        {messages.map((m, i) => (
          <div key={i}>
            <p className="cin-question">{m.q}</p>
            <p>{m.a}</p>
            <div className="cin-msg-meta">
              <span className="cin-mode-pill">
                {m.mode === 'ai' ? 'AI response' : 'Local fallback'}
              </span>
              <a className="cin-source" href={m.sourceHref} onClick={close}>
                {m.sourceLabel} ↗
              </a>
            </div>
          </div>
        ))}
        {busy && <p role="status">Preparing an answer…</p>}
        {error && (
          <p className="cin-chat-note" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="cin-prompts">
        {[
          'Tell me about Pulse',
          'How can I contact you?',
          'What is your CGPA?',
          'What open-source contributions have you made?',
          'Are you available for internships?',
        ].map((prompt) => (
          <button key={prompt} type="button" disabled={busy} onClick={() => ask(prompt)}>
            {prompt}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(q);
        }}
      >
        <input
          ref={inputRef}
          aria-label="Ask Dev AI"
          maxLength={500}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ask about projects, PRs, skills…"
        />
        <button type="submit" disabled={busy} aria-label="Send message">
          ↗
        </button>
      </form>
    </aside>
  );
}

export default function Index() {
  const [chat, setChat] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [caseIndex, setCaseIndex] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const [activeNav, setActiveNav] = useState<string>('');
  const start = useRef(0);
  const dragged = useRef(false);
  const caseTriggerRef = useRef<HTMLButtonElement | null>(null);
  const resumeTriggerRef = useRef<HTMLButtonElement | null>(null);
  const chatTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Active navigation indicator via IntersectionObserver
  useEffect(() => {
    const ids = [...NAV_ITEMS.map((item) => item.id), 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const step = (n: number) => setActive((i) => (i + n + PROJECTS.length) % PROJECTS.length);

  const closeCase = () => {
    setCaseIndex(null);
    requestAnimationFrame(() => caseTriggerRef.current?.focus());
  };

  const closeResume = () => {
    setResumeOpen(false);
    requestAnimationFrame(() => resumeTriggerRef.current?.focus());
  };

  const closeChat = () => {
    setChat(false);
    requestAnimationFrame(() => chatTriggerRef.current?.focus());
  };

  return (
    <div className="cinematic min-h-screen bg-background">
      <Progress />
      <a className="cin-skip" href="#main-content">
        Skip to content
      </a>

      <nav className="cin-nav" aria-label="Primary navigation">
        <a href="#home" className="cin-brand">
          <span className="cin-brand-mark" aria-hidden="true">
            D
          </span>
          {PROFILE.domain}
        </a>
        <div>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeNav === item.id ? 'location' : undefined}
              className={activeNav === item.id ? 'is-active' : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          className="cin-primary"
          href="#contact"
          aria-current={activeNav === 'contact' ? 'location' : undefined}
        >
          Contact ↗
        </a>
      </nav>

      <main id="main-content">
        {/* Typography-first Hero with editorial Open Source highlights */}
        <section id="home" className="cin-hero">
          <div className="cin-intro">
            <span className="cin-kicker">MIRAI SCHOOL OF TECHNOLOGY · B.TECH AI/ML ’29</span>
            <h1>{PROFILE.name}</h1>
            <h2>{PROFILE.role}</h2>
            <p>{PROFILE.headline}</p>
            <div className="cin-actions">
              <a className="cin-primary inline-flex items-center gap-2" href="#projects">
                View Projects
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                ref={resumeTriggerRef}
                type="button"
                className="inline-flex items-center gap-2"
                onClick={() => setResumeOpen(true)}
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                View Résumé
              </button>
            </div>
            <p className="cin-availability">{PROFILE.availability}</p>
            <div className="cin-social">
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" aria-hidden="true" />
                GitHub
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="cin-overview" aria-label="Open source highlights">
            <div className="cin-overview-head">
              <span className="cin-kicker">OPEN SOURCE RECORD</span>
              <a href="#open-source" className="cin-overview-link">
                All 27 PRs ↗
              </a>
            </div>

            <div className="cin-metrics">
              <div className="cin-metric">
                <strong>{OPEN_SOURCE_SUMMARY.mergedPRs}</strong>
                <span>Merged PRs</span>
              </div>
              <div className="cin-metric">
                <strong>{OPEN_SOURCE_SUMMARY.externalProjects}</strong>
                <span>External projects</span>
              </div>
            </div>

            <div className="cin-hero-prs">
              {HERO_FEATURED_PRS.map((pr) => (
                <a
                  key={`${pr.repo}-${pr.number}`}
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cin-hero-pr"
                >
                  <GitMerge className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <strong>
                      {pr.repoDisplay} <small>#{pr.number}</small>
                    </strong>
                    <span className="cin-hero-pr-title">{pr.title}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
                </a>
              ))}
            </div>
          </aside>
        </section>

        {/* Interactive Project Carousel — manual rotation by default */}
        <section id="selected-work" className="cin-work" aria-label="Selected work">
          <div className="cin-work-head">
            <h2>— Selected Work</h2>
            <span className="text-xs text-muted-foreground">
              {active + 1} / {PROJECTS.length}
            </span>
          </div>
          <div
            className="cin-carousel"
            onPointerDown={(e) => {
              start.current = e.clientX;
              dragged.current = false;
            }}
            onPointerUp={(e) => {
              if (Math.abs(e.clientX - start.current) > 45) {
                dragged.current = true;
                step(e.clientX < start.current ? 1 : -1);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault();
                step(e.key === 'ArrowLeft' ? -1 : 1);
              }
            }}
          >
            <button type="button" aria-label="Previous project" onClick={() => step(-1)}>
              ‹
            </button>
            <div className="cin-cards">
              {PROJECTS.map((_, i) => {
                const idx = (active + i) % PROJECTS.length;
                const p = PROJECTS[idx];
                return (
                  <article
                    key={p.id}
                    className={'cin-project ' + (i === 0 ? 'featured' : '')}
                  >
                    <button
                      type="button"
                      className="cin-project-trigger"
                      aria-label={`Open ${p.shortTitle} case study`}
                      onClick={(e) => {
                        if (dragged.current) {
                          dragged.current = false;
                          return;
                        }
                        caseTriggerRef.current = e.currentTarget;
                        setCaseIndex(idx);
                      }}
                    >
                      <ProjectCardPreview index={idx} />
                      <div className="cin-project-info">
                        <strong>{p.shortTitle}</strong>
                        <small>{p.type}</small>
                      </div>
                    </button>
                    <div className="cin-project-links">
                      {p.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
            <button type="button" aria-label="Next project" onClick={() => step(1)}>
              ›
            </button>
          </div>
          <div className="cin-dots">
            {PROJECTS.map((p, i) => (
              <button
                type="button"
                aria-label={'Show ' + p.shortTitle}
                aria-pressed={i === active}
                key={p.id}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </section>

        <OpenSource />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>

      <Footer />

      {resumeOpen && <ResumeDialog close={closeResume} />}
      {caseIndex !== null && <CaseStudy index={caseIndex} close={closeCase} />}
      {chat ? (
        <Chat close={closeChat} />
      ) : (
        <button
          ref={chatTriggerRef}
          type="button"
          aria-label="Open portfolio assistant"
          className="cin-launch cin-primary"
          onClick={() => setChat(true)}
        >
          Ask Dev AI
        </button>
      )}
    </div>
  );
}
