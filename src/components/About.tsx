import { Award, Brain, Code2, GitPullRequest, GraduationCap, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { OPEN_SOURCE_SUMMARY, PROFILE } from '@/data/portfolio';

const About = () => {
  const focusAreas = [
    {
      icon: Code2,
      title: 'Full-Stack Web',
      description: 'React, Next.js, TypeScript, Node.js, Express, REST APIs, PostgreSQL and MongoDB.',
    },
    {
      icon: Brain,
      title: 'Applied AI & Retrieval',
      description: 'Source-backed RAG pipelines, OCR processing, hybrid BM25/vector search and citations.',
    },
    {
      icon: GitPullRequest,
      title: 'Open Source',
      description: `${OPEN_SOURCE_SUMMARY.mergedPRs} merged PRs across ${OPEN_SOURCE_SUMMARY.externalProjects} external repositories including CPython and Apache projects.`,
    },
    {
      icon: ShieldCheck,
      title: 'Testing & CI',
      description: 'Automated checks with GitHub Actions, Vitest and Playwright browser verification.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span className="cin-kicker block mb-3">ABOUT</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gradient tracking-tight">
              Background &amp; Education
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <Card className="card-glow rounded-2xl">
                <CardContent className="p-6 md:p-8 space-y-4">
                  <p className="text-base leading-relaxed text-foreground/95">
                    I’m {PROFILE.name}, a B.Tech student in Artificial Intelligence &amp; Machine
                    Learning at {PROFILE.education.institution} (expected graduation{' '}
                    {PROFILE.education.expectedGraduation}).
                  </p>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    My work focuses on practical full-stack web applications, source-backed AI
                    retrieval systems, and contributing fixes, tests, CI improvements, and
                    documentation to established open-source repositories.
                  </p>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {PROFILE.availability}.
                  </p>
                </CardContent>
              </Card>

              <div className="grid sm:grid-cols-2 gap-4">
                {focusAreas.map((item) => (
                  <Card key={item.title} className="card-glow rounded-2xl">
                    <CardContent className="p-5">
                      <item.icon className="w-5 h-5 text-primary mb-2.5" aria-hidden="true" />
                      <h3 className="font-semibold text-sm text-foreground mb-1">{item.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-6" id="education">
              <Card className="card-glow rounded-2xl">
                <CardContent className="p-6 md:p-8">
                  <h3 className="text-lg font-semibold mb-4 text-primary flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    Education
                  </h3>
                  <h4 className="font-semibold text-foreground text-base md:text-lg">
                    {PROFILE.education.degree}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {PROFILE.education.institution}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="skill-badge text-xs">
                      Expected graduation: {PROFILE.education.expectedGraduation}
                    </span>
                    <span className="skill-badge text-xs">
                      CGPA: {PROFILE.education.cgpa}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-glow rounded-2xl">
                <CardContent className="p-6 md:p-8">
                  <h3 className="text-lg font-semibold mb-3 text-primary flex items-center gap-2">
                    <Award className="w-5 h-5" aria-hidden="true" />
                    Certification
                  </h3>
                  <h4 className="font-semibold text-foreground">{PROFILE.certification.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {PROFILE.certification.issuer}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
