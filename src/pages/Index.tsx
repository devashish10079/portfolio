import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, GitMerge, ArrowRight, FileSearch, ShieldCheck, Activity } from 'lucide-react';
import OpenSource from '@/components/OpenSource';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import {
  buildLocalPortfolioAnswer,
  OPEN_SOURCE_HIGHLIGHTS,
  OPEN_SOURCE_SUMMARY,
  PROFILE,
  PROJECTS,
} from '@/data/portfolio';
import './cinematic.css';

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
  const Icon = project.id === 'scansift' ? FileSearch : project.id === 'expense-tracker' ? ShieldCheck : Activity;
  return (
    <div className="cin-project-preview" aria-hidden="true">
      <Icon className="w-7 h-7 text-primary mb-2" />
      <div className="cin-preview-tags">
        {project.stack.slice(0, 3).map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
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
          <a className="cin-primary" href="#projects" onClick={close}>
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
      if (controller.signal.aborted) return;
      responseMode = 'local';
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }

    if (controller.signal.aborted) return;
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
              ? 'AI-generated from portfolio facts'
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
          Hi! Ask about my featured projects (Pulse, ScanSift, Expense Tracker), my 27 merged
          open-source PRs, skills, education, or internship interests.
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
        {error && <p className="cin-chat-note" role="alert">{error}</p>}
      </div>

      <div className="cin-prompts">
        {[
          'Tell me about Pulse',
          'Your open-source PRs',
          'What is ScanSift?',
          'Education & CGPA',
          'How can I contact you?',
        ].map((prompt) => (
          <button key={prompt} type="button" onClick={() => ask(prompt)}>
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
        <button type="submit" disabled={busy} aria-label="Send">
          ↗
        </button>
      </form>
    </aside>
  );
}

export default function Index() {
  const [chat, setChat] = useState(false);
  const [caseIndex, setCaseIndex] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const start = useRef(0);
  const dragged = useRef(false);
  const [paused, setPaused] = useState(
    () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (
      paused ||
      hover ||
      chat ||
      caseIndex !== null ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => setActive((i) => (i + 1) % PROJECTS.length), 6500);
    return () => clearInterval(timer);
  }, [paused, hover, chat, caseIndex]);

  const step = (n: number) => setActive((i) => (i + n + PROJECTS.length) % PROJECTS.length);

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
          <a href="#selected-work">Work</a>
          <a href="#open-source">Open Source</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
        </div>
        <a className="cin-primary" href="#contact">
          Contact ↗
        </a>
      </nav>

      <main id="main-content">
        {/* Typography-first Hero with compact Engineering Overview */}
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
              <button type="button" onClick={() => setChat(true)}>
                Ask Dev AI
              </button>
            </div>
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

          <aside className="cin-overview" aria-label="Engineering overview">
            <div className="cin-overview-head">
              <span className="cin-kicker">ENGINEERING SNAPSHOT</span>
              <a href="#open-source" className="cin-overview-link">
                View PRs ↗
              </a>
            </div>

            <div className="cin-metrics">
              <div className="cin-metric">
                <strong>{OPEN_SOURCE_SUMMARY.mergedPRs}</strong>
                <span>Merged PRs</span>
              </div>
              <div className="cin-metric">
                <strong>{OPEN_SOURCE_SUMMARY.externalProjects}</strong>
                <span>Open-source projects</span>
              </div>
              <div className="cin-metric">
                <strong>8.5</strong>
                <span>CGPA / 10 (Y1)</span>
              </div>
            </div>

            <div className="cin-overview-block">
              <span className="cin-overview-label">Core Specializations</span>
              <div className="cin-overview-tags">
                <span>React / Next.js / TypeScript</span>
                <span>Node.js / Express / APIs</span>
                <span>Python / RAG / OCR</span>
                <span>PostgreSQL / MongoDB</span>
                <span>Vitest / Playwright / CI</span>
              </div>
            </div>

            <div className="cin-overview-block">
              <span className="cin-overview-label flex items-center gap-1.5">
                <GitMerge className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                Selected Upstream Repositories
              </span>
              <p className="cin-overview-repos">
                {OPEN_SOURCE_HIGHLIGHTS.map((h) => h.split(' (')[0]).join(' · ')}
              </p>
            </div>
          </aside>
        </section>

        {/* Interactive Project Carousel (synced with PROJECTS) */}
        <section id="selected-work" className="cin-work" aria-label="Selected work">
          <div className="cin-work-head">
            <h2>— Selected Work</h2>
            <button
              type="button"
              className="cin-motion-toggle"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
            >
              {paused ? 'Play carousel' : 'Pause carousel'}
            </button>
          </div>
          <div
            className="cin-carousel"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onFocusCapture={() => setHover(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setHover(false);
            }}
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
                  <button
                    key={p.id}
                    type="button"
                    className={'cin-project ' + (i === 0 ? 'featured' : '')}
                    onClick={() => {
                      if (dragged.current) {
                        dragged.current = false;
                        return;
                      }
                      setCaseIndex(idx);
                    }}
                  >
                    <ProjectCardPreview index={idx} />
                    <div className="cin-project-info">
                      <strong>{p.shortTitle}</strong>
                      <small>{p.type}</small>
                    </div>
                  </button>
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

      {caseIndex !== null && <CaseStudy index={caseIndex} close={() => setCaseIndex(null)} />}
      {chat ? (
        <Chat close={() => setChat(false)} />
      ) : (
        <button
          type="button"
          className="cin-launch cin-primary"
          onClick={() => setChat(true)}
        >
          Ask Dev AI
        </button>
      )}
    </div>
  );
}
