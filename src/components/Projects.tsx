import { ExternalLink, Github, Binary, ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { COMPETITIVE_PROGRAMMING, PROJECTS } from '@/data/portfolio';

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-card/40">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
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
                className="project-card overflow-hidden border border-border rounded-2xl bg-card/60"
              >
                <div className={project.image ? 'grid lg:grid-cols-[1.05fr_1fr]' : ''}>
                  {project.image && (
                    <div className="relative bg-background/60 border-b lg:border-b-0 lg:border-r border-border flex items-center justify-center p-4 md:p-6">
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        loading="lazy"
                        width={1280}
                        height={720}
                        className="w-full h-auto rounded-xl border border-border/80 object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 md:p-8 flex flex-col gap-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-mono text-primary">
                          0{index + 1} · {project.type}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-1 tracking-tight">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-3 text-sm">
                      <div className="rounded-xl border border-border/80 bg-background/40 p-3.5">
                        <h4 className="font-semibold text-foreground mb-1 text-xs uppercase tracking-wider text-primary">
                          Problem
                        </h4>
                        <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                          {project.caseStudy.problem}
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/80 bg-background/40 p-3.5">
                        <h4 className="font-semibold text-foreground mb-1 text-xs uppercase tracking-wider text-primary">
                          Implementation
                        </h4>
                        <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                          {project.caseStudy.implementation}
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/80 bg-background/40 p-3.5">
                        <h4 className="font-semibold text-foreground mb-1 text-xs uppercase tracking-wider text-primary">
                          Technical Challenges
                        </h4>
                        <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                          {project.caseStudy.challenges}
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/80 bg-background/40 p-3.5">
                        <h4 className="font-semibold text-foreground mb-1 text-xs uppercase tracking-wider text-primary">
                          Outcomes &amp; Verification
                        </h4>
                        <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                          {project.caseStudy.outcomes}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2.5 py-1 rounded-full border border-border text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1 mt-auto">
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
                            <Github className="w-4 h-4" />
                          ) : (
                            <ExternalLink className="w-4 h-4" />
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
          <div id="competitive-programming" className="mt-12 scroll-mt-24">
            <Card className="border border-border bg-card/40 rounded-2xl">
              <CardContent className="p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-5 justify-between">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl shrink-0">
                    <Binary className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {COMPETITIVE_PROGRAMMING.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
                      {COMPETITIVE_PROGRAMMING.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {COMPETITIVE_PROGRAMMING.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-0.5 rounded-full border border-border text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <a
                  href={COMPETITIVE_PROGRAMMING.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline shrink-0"
                >
                  GitHub profile
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
