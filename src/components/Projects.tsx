import { useEffect, useRef } from 'react';
import { ExternalLink, Github, Truck, Store, Rocket, Binary } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type ProjectLink = { label: string; url: string; type: 'live' | 'github' };

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const featured = {
    title: 'TruckMate',
    subtitle: 'Full-Stack Logistics Platform',
    summary:
      'A logistics platform for truck owners and drivers to manage trips, expenses, fleet data and GPS-based tracking.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Android',
      'Jetpack Compose',
      'AI-Assisted Development',
    ],
    coreStack: ['Next.js + TypeScript', 'Supabase / PostgreSQL', 'Android / Jetpack Compose'],
    features: [
      'Built and iteratively developed a logistics platform for truck owners and drivers to manage trips, expenses, fleet data, and GPS-based tracking.',
      'Designed role-based workflows covering fleet management, truck-driver assignment, trip management, expense tracking, and location updates.',
      'Integrated Supabase/PostgreSQL authentication and Row Level Security (RLS) for role-specific access to operational data.',
      'Developed and tested an owner-facing web application alongside a dedicated Android driver application.',
    ],
    icon: Truck,
    links: [] as ProjectLink[],
  };

  const projects = [
    {
      title: 'Mobile Store Management System',
      subtitle: 'Backend / Full-Stack Application',
      summary:
        'A store management application with an MVC-oriented backend and server-side rendered views.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'EJS'],
      features: [
        'Developed a full-stack store management application using an MVC-oriented backend structure.',
        'Implemented CRUD workflows, MongoDB persistence, Mongoose models, Express routes, and server-side rendered EJS views.',
        'Built backend functionality for managing store data through structured routes and database operations.',
      ],
      icon: Store,
      links: [] as ProjectLink[],
    },
    {
      title: 'AI Journey',
      subtitle: 'Personal AI/ML Learning Platform',
      summary:
        'A responsive platform documenting and presenting my ongoing AI/ML learning journey.',
      technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'],
      features: [
        'Built and deployed a responsive personal AI/ML learning platform using a component-based React and TypeScript architecture.',
        'Created reusable UI components and structured the application for documenting and presenting an ongoing technical learning journey.',
      ],
      icon: Rocket,
      links: [
        {
          label: 'View Project',
          url: 'https://devashish-ai-journey.lovable.app',
          type: 'live' as const,
        },
      ],
    },
  ];

  const dsa = {
    title: 'DSA & Competitive Programming',
    subtitle: 'Coding & Algorithm Journey',
    summary:
      'An ongoing practice track rather than a product — dedicated repositories for algorithms and contest problem solving.',
    technologies: ['C++', 'Data Structures & Algorithms', 'CodeChef', 'Codeforces'],
    features: [
      'Maintained dedicated repositories for DSA practice and competitive programming.',
      'Covers algorithms, problem solving, and contest-based practice.',
    ],
    icon: Binary,
    links: [
      { label: 'GitHub', url: 'https://github.com/devashish10079', type: 'github' as const },
    ],
  };

  const renderLinks = (links: ProjectLink[]) =>
    links.length > 0 && (
      <div className="flex flex-wrap gap-3 pt-2">
        {links.map((link) => (
          <Button key={link.url}
              asChild
              variant="outline"
              size="sm"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <a href={link.url} target="_blank" rel="noopener noreferrer">
              {link.type === 'github' ? (
                <Github className="w-4 h-4 mr-2" />
              ) : (
                <ExternalLink className="w-4 h-4 mr-2" />
              )}
              {link.label}
              </a>
            </Button>
        ))}
      </div>
    );

  return (
    <section ref={sectionRef} id="projects" className="py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-glow mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Full-stack, backend, mobile and algorithmic work built while studying AI &amp; ML
            </p>
          </div>

          {/* Featured Project */}
          <div className="mb-12 fade-in">
            <Card className="project-card border-2 border-primary/40 shadow-glow">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                      <featured.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl md:text-3xl text-foreground break-words">
                        {featured.title}
                      </CardTitle>
                      <p className="text-base md:text-lg text-primary font-medium">
                        {featured.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="skill-badge text-xs self-start">Featured Project</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  {featured.summary}
                </p>

                <div className="grid sm:grid-cols-3 gap-3">
                  {featured.coreStack.map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-primary/30 bg-primary/5 p-3 text-center text-sm font-medium text-primary"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    ['Problem', 'Truck owners and drivers need a shared view of trips, fleet assignments, expenses and location updates.'],
                    ['Approach', 'An owner-facing web interface and Android driver application, with role-specific data access through Supabase and PostgreSQL.'],
                    ['Evidence & status', 'Personal project; production usage, performance metrics and commercial outcomes have not been published.'],
                  ].map(([heading, copy]) => <div key={heading} className="rounded-lg border p-4 bg-background"><h4 className="font-semibold mb-2">{heading}</h4><p className="text-sm text-muted-foreground">{copy}</p></div>)}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Key Contributions</h4>
                  <ul className="space-y-2">
                    {featured.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm md:text-base text-muted-foreground">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {featured.technologies.map((tech) => (
                    <span key={tech} className="skill-badge text-xs md:text-sm">
                      {tech}
                    </span>
                  ))}
                </div>

                {renderLinks(featured.links)}
              </CardContent>
            </Card>
          </div>

          {/* Other Projects */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {projects.map((project) => (
              <div key={project.title} className="fade-in">
                <Card className="project-card h-full group">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                        <project.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-foreground break-words">
                          {project.title}
                        </CardTitle>
                        <p className="text-sm text-primary font-medium">{project.subtitle}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      {project.summary}
                    </p>
                    <div className="rounded-lg border p-3 text-sm space-y-2">
                      <p><strong>Problem: </strong>{project.title === 'AI Journey' ? 'Organize and present ongoing technical learning.' : 'Manage store records with structured, persistent workflows.'}</p>
                      <p><strong>Approach: </strong>{project.title === 'AI Journey' ? 'Reusable responsive React components.' : 'MVC routes, database models and server-rendered views.'}</p>
                      <p className="text-muted-foreground">Personal project; no measured business outcome published.</p>
                    </div>
                    <ul className="space-y-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex gap-3 text-sm text-muted-foreground">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="skill-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                    {renderLinks(project.links)}
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* DSA journey */}
          <div className="fade-in">
            <Card className="card-glow">
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row gap-6 md:items-center">
                  <div className="bg-primary/10 p-4 rounded-lg self-start">
                    <dsa.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground">{dsa.title}</h3>
                      <p className="text-sm text-primary font-medium">{dsa.subtitle}</p>
                    </div>
                    <p className="text-muted-foreground text-sm md:text-base">{dsa.summary}</p>
                    <ul className="space-y-2">
                      {dsa.features.map((feature) => (
                        <li key={feature} className="flex gap-3 text-sm text-muted-foreground">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {dsa.technologies.map((tech) => (
                        <span key={tech} className="skill-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                    {renderLinks(dsa.links)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
