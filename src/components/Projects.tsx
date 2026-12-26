import { ExternalLink, Github, Binary, ArrowUpRight, ChevronDown } from 'lucide-react';
import { COMPETITIVE_PROGRAMMING, PROJECTS } from '@/data/portfolio';

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-card/40">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span className="cin-kicker block mb-3">CASE STUDIES</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gradient tracking-tight">
              Featured Projects
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
              Full-stack web applications and source-backed AI systems verified directly against their public repositories.
            </p>
          </div>

          <div className="space-y-8">
            {PROJECTS.map((project, index) => (
              <article
                key={project.id}
                id={project.sectionId}
                className="scroll-mt-24 border border-border rounded-2xl bg-card/60 overflow-hidden transition-colors hover:border-primary/40"
              >
                <div
                  className={
                    project.image
                      ? 'grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-start'
                      : ''
                  }
                >
                  {project.image && (
                    <figure className="p-5 md:p-7 pb-0 lg:pb-7 lg:pr-0">
                      <div className="rounded-xl overflow-hidden border border-border bg-background">
                        <img
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          loading="lazy"
                          width={1280}
                          height={720}
                          className="w-full h-auto block object-cover aspect-[16/9]"
                        />
                      </div>
                      {project.imageCaption && (
                        <figcaption className="text-xs text-muted-foreground mt-2.5">
                          {project.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  <div className="p-6 md:p-8 flex flex-col gap-4">
                    <div>
                      <span className="text-xs font-mono text-primary">
                        0{index + 1} · {project.type}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-1 tracking-tight">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="text-xs md:text-sm text-foreground/85 border-l-2 border-primary/60 pl-4 py-0.5 space-y-1">
                      <p>
                        <strong className="text-foreground">Problem:</strong>{' '}
                        <span className="text-muted-foreground">{project.caseStudy.problem}</span>
                      </p>
                      <p>
                        <strong className="text-foreground">Outcome:</strong>{' '}
                        <span className="text-muted-foreground">{project.caseStudy.outcomes}</span>
                      </p>
                    </div>

                    <details className="group rounded-xl border border-border/80 bg-background/40 px-4 py-3 text-sm">
                      <summary className="cursor-pointer list-none flex items-center justify-between gap-2 font-medium text-foreground">
                        <span>Implementation &amp; technical challenges</span>
                        <ChevronDown
                          className="w-4 h-4 text-muted-foreground transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="mt-3 pt-3 border-t border-border/70 space-y-2.5 text-xs md:text-sm text-muted-foreground leading-relaxed">
                        <p>
                          <strong className="text-foreground">Implementation:</strong>{' '}
                          {project.caseStudy.implementation}
                        </p>
                        <p>
                          <strong className="text-foreground">Technical challenges:</strong>{' '}
                          {project.caseStudy.challenges}
                        </p>
                        <p className="text-xs font-mono text-primary/90 pt-1">
                          {project.stack.join(' · ')}
                        </p>
                      </div>
                    </details>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            link.type === 'live'
                              ? 'cin-primary inline-flex items-center gap-2 text-sm !py-2.5 !px-5'
                              : 'inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors'
                          }
                        >
                          {link.type === 'github' ? (
                            <Github className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                          )}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Dedicated compact Competitive Programming section */}
          <div
            id="competitive-programming"
            className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-background/40 p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-5 justify-between"
          >
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-2.5 rounded-xl shrink-0">
                <Binary className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base md:text-lg font-semibold text-foreground">
                  {COMPETITIVE_PROGRAMMING.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
                  {COMPETITIVE_PROGRAMMING.summary}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {COMPETITIVE_PROGRAMMING.profiles.map((profile) =>
                profile.url ? (
                  <a
                    key={profile.label}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    {profile.label}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    key={profile.label}
                    className="text-xs text-muted-foreground px-3 py-1.5 rounded-full border border-border/60"
                  >
                    {profile.label}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
